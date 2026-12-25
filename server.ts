import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import {
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  buildStaticSiteDataJson,
  getAllPrerenderRoutes,
} from './src/utils/seo.ts';
import {
  addUserProperty,
  addUserTask,
  createBookingEnquiry,
  createContactSubmission,
  createCustomerQuotationAdmin,
  createReviewRecord,
  deleteProfessionalRecord,
  deleteReviewRecord,
  getAdminOverview,
  getOrCreateUser,
  getPublicSiteData,
  getUserPortalData,
  isAdminEmail,
  respondUserQuotation,
  setConfigByKey,
  submitUserPaymentProof,
  updateEnquiryAdmin,
  updateUserProfile,
  upsertProfessionalRecord,
  verifyPaymentAdmin,
} from './src/db/queries.ts';
import { optionalAuth, requireAuth, type AuthRequest } from './src/middleware/auth.ts';
import {
  isValidEthiopianPhone,
  normalizeEthiopianPhone,
  validateBookingStep1,
  validateBookingStep2,
} from './src/utils/boldfixLogic.ts';
import {
  createRateLimiter,
  isHoneypotTriggered,
  normalizeClientKey,
} from './src/utils/rateLimit.ts';
import { readSupabaseOpsConfig, syncBookingToSupabase } from './src/lib/supabaseOps.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env['PORT'] || 3000);

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '4mb' }));

  // SEO & GEO: robots.txt, XML sitemap, and llms.txt
  const resolveServerBaseUrl = (req: express.Request) =>
    process.env['SITE_URL'] ||
    process.env['APP_URL'] ||
    `${req.protocol}://${req.get('host') || 'localhost:3000'}`;

  app.get('/robots.txt', (req, res) => {
    res.type('text/plain').send(buildRobotsTxt(resolveServerBaseUrl(req)));
  });

  app.get('/llms.txt', (req, res) => {
    res.type('text/plain; charset=utf-8').send(buildLlmsTxt(resolveServerBaseUrl(req)));
  });

  app.get('/sitemap.xml', (req, res) => {
    res
      .type('application/xml')
      .send(buildSitemapXml(resolveServerBaseUrl(req), getAllPrerenderRoutes()));
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'boldfix-handyman-service' });
  });

  // Public site configuration, membership plans, areas, published staff & reviews
  app.get('/api/public/site-data', async (_req, res) => {
    if (!(process.env['SQL_HOST'] || '').trim()) {
      res.type('application/json').send(buildStaticSiteDataJson());
      return;
    }
    try {
      const data = await getPublicSiteData();
      res.json(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to load site data';
      res.status(500).json({ error: message });
    }
  });

  async function notifySubmission(payload: {
    type: 'booking' | 'contact';
    subject: string;
    summaryLines: string[];
  }): Promise<boolean> {
    let sent = false;
    const resendKey = (process.env['RESEND_API_KEY'] || '').trim();
    const notifyTo = (process.env['NOTIFY_EMAIL_TO'] || '').trim();
    const notifyFrom = (process.env['NOTIFY_EMAIL_FROM'] || '').trim();

    if (resendKey && notifyTo && notifyFrom) {
      try {
        const emailRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: notifyFrom,
            to: notifyTo.split(',').map((e) => e.trim()).filter(Boolean),
            subject: payload.subject,
            text: payload.summaryLines.join('\n'),
          }),
        });
        if (emailRes.ok) {
          sent = true;
        } else {
          console.error('Resend notification failed with status:', emailRes.status);
        }
      } catch (err) {
        console.error('Resend notification error:', err);
      }
    }

    const webhookUrl = (process.env['NOTIFICATION_WEBHOOK_URL'] || '').trim();
    if (webhookUrl) {
      try {
        const parsed = new URL(webhookUrl);
        if (parsed.protocol === 'https:') {
          const hookRes = await fetch(parsed.toString(), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              type: payload.type,
              subject: payload.subject,
              text: payload.summaryLines.join('\n'),
              createdAt: new Date().toISOString(),
            }),
          });
          if (hookRes.ok) {
            sent = true;
          } else {
            console.error('Webhook notification failed with status:', hookRes.status);
          }
        }
      } catch (err) {
        console.error('Webhook notification error:', err);
      }
    }

    return sent;
  }

  // Per-IP rate limiters for public submission forms (5 submissions per 10 minutes per endpoint)
  const formRateLimiter = createRateLimiter({
    windowMs: 10 * 60 * 1000,
    maxRequests: 5,
  });

  // Public Booking / Enquiry submission (optionally attached to authenticated user)
  app.post('/api/enquiries', optionalAuth, async (req: AuthRequest, res) => {
    try {
      const rate = formRateLimiter.check(normalizeClientKey(req.ip, 'enquiries'));
      if (!rate.allowed) {
        res.setHeader('Retry-After', String(rate.retryAfterSeconds));
        res.status(429).json({
          error:
            'Too many booking requests from this connection. Please wait a few minutes or reach us on WhatsApp or by phone.',
        });
        return;
      }

      const body = req.body ?? {};
      if (isHoneypotTriggered(body.website)) {
        res.status(400).json({ error: 'Submission could not be accepted.' });
        return;
      }
      const step1Errors = validateBookingStep1({
        customerName: String(body.customerName || ''),
        phone: String(body.phone || ''),
        email: String(body.email || ''),
        city: String(body.city || ''),
        neighborhood: String(body.neighborhood || ''),
        propertyType: String(body.propertyType || ''),
      });
      const selectedServices = Array.isArray(body.selectedServices)
        ? body.selectedServices.map((s: Record<string, unknown>) => ({
            categorySlug: String(s['categorySlug'] || ''),
            categoryTitle: String(s['categoryTitle'] || ''),
            problem: String(s['problem'] || ''),
          }))
        : [];
      const step2Errors = validateBookingStep2({
        selectedServices,
        description: String(body.description || ''),
      });

      const allErrors = { ...step1Errors, ...step2Errors };
      if (Object.keys(allErrors).length > 0) {
        res.status(400).json({ error: 'Please correct the highlighted fields.', fields: allErrors });
        return;
      }

      let dbUserId: number | undefined;
      if (req.user) {
        const dbUser = await getOrCreateUser(
          req.user.uid,
          req.user.email || '',
          String(body.customerName || req.user.name || ''),
        );
        dbUserId = dbUser.id;
      }

      const normalizedPhone = normalizeEthiopianPhone(String(body.phone || ''));
      const photos = Array.isArray(body.photos)
        ? body.photos.filter((p: unknown): p is string => typeof p === 'string').slice(0, 4)
        : [];
      const bookingPayload = {
        userId: dbUserId,
        customerName: String(body.customerName || ''),
        phone: normalizedPhone || String(body.phone || ''),
        email: String(body.email || ''),
        city: String(body.city || 'Addis Ababa'),
        neighborhood: String(body.neighborhood || ''),
        propertyType: String(body.propertyType || ''),
        propertySize: String(body.propertySize || ''),
        addressInstructions: String(body.addressInstructions || ''),
        serviceType: String(body.serviceType || 'individual'),
        selectedServices,
        description: String(body.description || ''),
        priority: String(body.priority || 'Standard'),
        preferredDate: String(body.preferredDate || ''),
        preferredTime: String(body.preferredTime || ''),
        notes: String(body.notes || ''),
        photos,
      };

      const hasLocalDb = Boolean((process.env['SQL_HOST'] || '').trim());
      const supabaseConfig = readSupabaseOpsConfig();

      let created: Awaited<ReturnType<typeof createBookingEnquiry>> | null = null;
      let localDbError: unknown = null;
      if (hasLocalDb) {
        try {
          created = await createBookingEnquiry(bookingPayload);
        } catch (err) {
          localDbError = err;
          console.error(
            'Local DB booking save failed:',
            err instanceof Error ? err.message : err,
          );
        }
      }

      let supabaseResult: Awaited<ReturnType<typeof syncBookingToSupabase>> | null = null;
      let supabaseError: unknown = null;
      if (supabaseConfig) {
        try {
          supabaseResult = await syncBookingToSupabase(
            {
              referenceCode: created?.referenceCode,
              customerName: bookingPayload.customerName,
              phone: bookingPayload.phone,
              email: bookingPayload.email,
              city: bookingPayload.city,
              neighborhood: bookingPayload.neighborhood,
              propertyType: bookingPayload.propertyType,
              propertySize: bookingPayload.propertySize,
              addressInstructions: bookingPayload.addressInstructions,
              serviceType: bookingPayload.serviceType,
              selectedServices,
              description: bookingPayload.description,
              priority: bookingPayload.priority,
              preferredDate: bookingPayload.preferredDate,
              preferredTime: bookingPayload.preferredTime,
              notes: bookingPayload.notes,
              photoCount: photos.length,
            },
            supabaseConfig,
          );
        } catch (err) {
          supabaseError = err;
          console.error(
            'Supabase operations booking sync failed:',
            err instanceof Error ? err.message : err,
          );
        }
      }

      if (!created && !supabaseResult) {
        if (supabaseError || localDbError) {
          res.status(502).json({
            error:
              'We could not register your booking right now. Please try again or reach us directly on WhatsApp or by phone.',
          });
          return;
        }
        res.status(503).json({
          error:
            'Booking storage is not configured yet. Please reach us directly on WhatsApp or by phone.',
        });
        return;
      }

      const finalReference = created?.referenceCode || supabaseResult!.requestCode;
      const summaryLines = [
        `Reference: ${finalReference}`,
        ...(supabaseResult ? [`Operations Request Code: ${supabaseResult.requestCode}`] : []),
        `Customer: ${bookingPayload.customerName}`,
        `Phone: ${bookingPayload.phone}`,
        `Email: ${bookingPayload.email || 'Not provided'}`,
        `Area: ${bookingPayload.neighborhood}, ${bookingPayload.city}`,
        `Services: ${selectedServices.map((s: { categoryTitle: string }) => s.categoryTitle).join(', ')}`,
        `Description: ${bookingPayload.description}`,
        `Preferred: ${bookingPayload.preferredDate || 'Flexible'} (${bookingPayload.preferredTime || 'Any'})`,
      ];

      const notified = await notifySubmission({
        type: 'booking',
        subject: `New Boldfix Booking Request: ${finalReference}`,
        summaryLines,
      });

      res.status(201).json({
        enquiry: created || {
          referenceCode: supabaseResult!.requestCode,
          customerName: bookingPayload.customerName,
          phone: bookingPayload.phone,
          email: bookingPayload.email,
          city: bookingPayload.city,
          neighborhood: bookingPayload.neighborhood,
          description: bookingPayload.description,
          priority: bookingPayload.priority,
          preferredDate: bookingPayload.preferredDate,
          preferredTime: bookingPayload.preferredTime,
          status: 'Call Registered',
        },
        supabaseSynced: Boolean(supabaseResult),
        notified,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to submit booking request';
      res.status(500).json({ error: message });
    }
  });

  // Public Contact Form
  app.post('/api/contact', async (req, res) => {
    try {
      const rate = formRateLimiter.check(normalizeClientKey(req.ip, 'contact'));
      if (!rate.allowed) {
        res.setHeader('Retry-After', String(rate.retryAfterSeconds));
        res.status(429).json({
          error:
            'Too many messages from this connection. Please wait a few minutes or reach us on WhatsApp or by phone.',
        });
        return;
      }

      const body = req.body ?? {};
      if (isHoneypotTriggered(body.website)) {
        res.status(400).json({ error: 'Submission could not be accepted.' });
        return;
      }
      const name = String(body.name || '').trim();
      const phone = String(body.phone || '').trim();
      const email = String(body.email || '').trim();
      const subject = String(body.subject || '').trim();
      const message = String(body.message || '').trim();

      if (name.length < 2 || !isValidEthiopianPhone(phone) || message.length < 5) {
        res.status(400).json({
          error: 'Please enter your name, a valid Ethiopian phone number (+251 / 09), and a message.',
        });
        return;
      }

      const saved = await createContactSubmission({
        name,
        phone: normalizeEthiopianPhone(phone) || phone,
        email,
        subject: subject || 'General Enquiry',
        message,
      });

      const notified = await notifySubmission({
        type: 'contact',
        subject: `New Boldfix Contact Message: ${saved.subject}`,
        summaryLines: [
          `Name: ${saved.name}`,
          `Phone: ${saved.phone}`,
          `Email: ${saved.email || 'Not provided'}`,
          `Topic: ${saved.subject}`,
          `Message: ${saved.message}`,
        ],
      });

      res.status(201).json({ contact: saved, notified });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to submit message';
      res.status(500).json({ error: message });
    }
  });

  // Authenticated Customer Portal Routes
  app.get('/api/portal/me', requireAuth, async (req: AuthRequest, res) => {
    try {
      const dbUser = await getOrCreateUser(
        req.user!.uid,
        req.user!.email || '',
        req.user!.name || '',
      );
      const portalData = await getUserPortalData(dbUser.id);
      res.json({ user: dbUser, ...portalData });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to load portal';
      res.status(500).json({ error: message });
    }
  });

  app.put('/api/portal/profile', requireAuth, async (req: AuthRequest, res) => {
    try {
      const dbUser = await getOrCreateUser(req.user!.uid, req.user!.email || '');
      const fullName = String(req.body?.fullName || '');
      const phone = String(req.body?.phone || '');
      const preferredLanguage = req.body?.preferredLanguage === 'am' ? 'am' : 'en';
      if (phone && !isValidEthiopianPhone(phone)) {
        res.status(400).json({ error: 'Please enter a valid Ethiopian phone number (+251 or 09/07).' });
        return;
      }
      const updated = await updateUserProfile(dbUser.id, {
        fullName,
        phone: phone ? normalizeEthiopianPhone(phone) : '',
        preferredLanguage,
      });
      res.json({ user: updated });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to update profile';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/portal/properties', requireAuth, async (req: AuthRequest, res) => {
    try {
      const dbUser = await getOrCreateUser(req.user!.uid, req.user!.email || '');
      const body = req.body ?? {};
      if (!String(body.label || '').trim() || !String(body.neighborhood || '').trim()) {
        res.status(400).json({ error: 'Property label and neighborhood are required.' });
        return;
      }
      const created = await addUserProperty(dbUser.id, {
        label: String(body.label),
        city: String(body.city || 'Addis Ababa'),
        neighborhood: String(body.neighborhood),
        propertyType: String(body.propertyType || 'Apartment'),
        propertySize: String(body.propertySize || ''),
        addressInstructions: String(body.addressInstructions || ''),
      });
      res.status(201).json({ property: created });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to add property';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/portal/tasks', requireAuth, async (req: AuthRequest, res) => {
    try {
      const dbUser = await getOrCreateUser(req.user!.uid, req.user!.email || '');
      const body = req.body ?? {};
      if (!String(body.title || '').trim()) {
        res.status(400).json({ error: 'Task title is required.' });
        return;
      }
      const photos = Array.isArray(body.photos)
        ? body.photos.filter((p: unknown): p is string => typeof p === 'string').slice(0, 4)
        : [];
      const created = await addUserTask(dbUser.id, {
        propertyId: body.propertyId ? Number(body.propertyId) : null,
        title: String(body.title),
        categorySlug: String(body.categorySlug || 'general-maintenance'),
        description: String(body.description || ''),
        priority: String(body.priority || 'Standard'),
        photos,
        scheduledVisitDate: String(body.scheduledVisitDate || ''),
        scheduledVisitWindow: String(body.scheduledVisitWindow || ''),
      });
      res.status(201).json({ task: created });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to add task';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/portal/quotations/:id/respond', requireAuth, async (req: AuthRequest, res) => {
    try {
      const dbUser = await getOrCreateUser(req.user!.uid, req.user!.email || '');
      const id = Number(req.params['id']);
      const decision = req.body?.decision === 'Approved' ? 'Approved' : 'Declined';
      const customerNote = String(req.body?.customerNote || '');
      const updated = await respondUserQuotation(dbUser.id, id, decision, customerNote);
      if (!updated) {
        res.status(404).json({ error: 'Quotation not found.' });
        return;
      }
      res.json({ quotation: updated });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to update quotation';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/portal/payments', requireAuth, async (req: AuthRequest, res) => {
    try {
      const dbUser = await getOrCreateUser(req.user!.uid, req.user!.email || '');
      const body = req.body ?? {};
      const invoiceId = Number(body.invoiceId);
      const amountEtb = Number(body.amountEtb);
      const transactionRef = String(body.transactionRef || '').trim();
      const method = String(body.method || 'Telebirr');

      if (!invoiceId || !amountEtb || amountEtb <= 0 || transactionRef.length < 3) {
        res.status(400).json({
          error: 'Select an invoice, enter a valid ETB amount, and provide your transaction reference.',
        });
        return;
      }

      const submission = await submitUserPaymentProof(dbUser.id, {
        invoiceId,
        method,
        amountEtb,
        transactionRef,
        receiptDataUrl: String(body.receiptDataUrl || ''),
        notes: String(body.notes || ''),
      });
      if (!submission) {
        res.status(404).json({ error: 'Invoice not found.' });
        return;
      }
      res.status(201).json({ payment: submission });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to submit payment proof';
      res.status(500).json({ error: message });
    }
  });

  // Administrator Middleware & Routes
  const requireAdmin = async (req: AuthRequest, res: express.Response, next: express.NextFunction) => {
    const email = req.user?.email || '';
    const dbUser = await getOrCreateUser(req.user!.uid, email);
    if (dbUser.role !== 'admin' && !isAdminEmail(email)) {
      res.status(403).json({ error: 'Administrator privileges required.' });
      return;
    }
    next();
  };

  app.get('/api/admin/overview', requireAuth, requireAdmin, async (_req, res) => {
    try {
      const overview = await getAdminOverview();
      res.json(overview);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to load admin overview';
      res.status(500).json({ error: message });
    }
  });

  app.put('/api/admin/config/:key', requireAuth, requireAdmin, async (req, res) => {
    try {
      const key = String(req.params['key'] || '');
      const allowedKeys = new Set([
        'business',
        'service_areas',
        'membership_plans',
        'faqs',
        'project_showcases',
      ]);
      if (!allowedKeys.has(key)) {
        res.status(400).json({ error: 'Unsupported configuration key.' });
        return;
      }
      const saved = await setConfigByKey(key, req.body?.value);
      res.json({ config: saved });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to save config';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/admin/professionals', requireAuth, requireAdmin, async (req, res) => {
    try {
      const body = req.body ?? {};
      if (!String(body.name || '').trim() || !String(body.specialization || '').trim()) {
        res.status(400).json({ error: 'Name and specialization are required.' });
        return;
      }
      const saved = await upsertProfessionalRecord({
        id: body.id ? Number(body.id) : undefined,
        name: String(body.name),
        roleTitle: String(body.roleTitle || 'Home Maintenance Technician'),
        specialization: String(body.specialization),
        experienceLabel: String(body.experienceLabel || ''),
        skills: Array.isArray(body.skills) ? body.skills.map(String) : [],
        bio: String(body.bio || ''),
        photoUrl: String(body.photoUrl || ''),
        status: String(body.status || 'Active'),
        isPublished: body.isPublished !== false,
      });
      res.status(201).json({ professional: saved });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to save technician';
      res.status(500).json({ error: message });
    }
  });

  app.delete('/api/admin/professionals/:id', requireAuth, requireAdmin, async (req, res) => {
    try {
      await deleteProfessionalRecord(Number(req.params['id']));
      res.json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to remove technician';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/admin/reviews', requireAuth, requireAdmin, async (req, res) => {
    try {
      const body = req.body ?? {};
      if (!String(body.customerName || '').trim() || !String(body.content || '').trim()) {
        res.status(400).json({ error: 'Customer name and review content are required.' });
        return;
      }
      const saved = await createReviewRecord({
        customerName: String(body.customerName),
        neighborhood: String(body.neighborhood || 'Bole'),
        city: String(body.city || 'Addis Ababa'),
        rating: Number(body.rating || 5),
        content: String(body.content),
        serviceCategory: String(body.serviceCategory || 'General Home Maintenance'),
        photoUrl: String(body.photoUrl || ''),
        isVerified: body.isVerified !== false,
        published: body.published !== false,
      });
      res.status(201).json({ review: saved });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to save review';
      res.status(500).json({ error: message });
    }
  });

  app.delete('/api/admin/reviews/:id', requireAuth, requireAdmin, async (req, res) => {
    try {
      await deleteReviewRecord(Number(req.params['id']));
      res.json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to delete review';
      res.status(500).json({ error: message });
    }
  });

  app.put('/api/admin/enquiries/:id', requireAuth, requireAdmin, async (req, res) => {
    try {
      const updated = await updateEnquiryAdmin(Number(req.params['id']), {
        status: String(req.body?.status || 'Reviewing'),
        assignedProfessionalName: String(req.body?.assignedProfessionalName || ''),
      });
      res.json({ enquiry: updated });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to update enquiry';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/admin/quotations', requireAuth, requireAdmin, async (req, res) => {
    try {
      const body = req.body ?? {};
      const userId = Number(body.userId);
      const title = String(body.title || '').trim();
      const scopeSummary = String(body.scopeSummary || '').trim();
      const lineItems = Array.isArray(body.lineItems)
        ? body.lineItems.map((i: Record<string, unknown>) => ({
            label: String(i['label'] || ''),
            amountEtb: Number(i['amountEtb'] || 0),
          }))
        : [];
      if (!userId || !title || lineItems.length === 0) {
        res.status(400).json({ error: 'Customer ID, title, and line items are required.' });
        return;
      }
      const created = await createCustomerQuotationAdmin({
        userId,
        title,
        scopeSummary,
        lineItems,
      });
      res.status(201).json({ quotation: created });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to create quotation';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/admin/payments/:id/verify', requireAuth, requireAdmin, async (req, res) => {
    try {
      const decision = req.body?.decision === 'Verified' ? 'Verified' : 'Rejected';
      const updated = await verifyPaymentAdmin(
        Number(req.params['id']),
        decision,
        String(req.body?.adminNote || ''),
      );
      if (!updated) {
        res.status(404).json({ error: 'Payment submission not found.' });
        return;
      }
      res.json({ payment: updated });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to verify payment';
      res.status(500).json({ error: message });
    }
  });

  // Vite dev middleware or static dist serving
  if (process.env['NODE_ENV'] !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const localDistDir = path.resolve(__dirname, 'dist');
    const siblingHttpdocsDir = path.resolve(__dirname, '../httpdocs');
    const distDir = (process.env['STATIC_DIR'] || '').trim()
      ? path.resolve(process.env['STATIC_DIR']!)
      : fs.existsSync(localDistDir)
        ? localDistDir
        : siblingHttpdocsDir;
    app.use(express.static(distDir));
    app.get('*', (req, res) => {
      const reqPath = req.path.replace(/\/+$/, '') || '/';
      if (reqPath.startsWith('/api/')) {
        res.status(404).json({ error: 'API endpoint not found.' });
        return;
      }
      const isAppRoute = /^\/(login|register|portal|admin)(\/|$)/.test(reqPath);
      if (isAppRoute) {
        const fallback = path.join(distDir, '200.html');
        res.sendFile(
          fs.existsSync(fallback) ? fallback : path.join(distDir, 'index.html'),
        );
        return;
      }
      const notFoundPath = path.join(distDir, '404.html');
      if (fs.existsSync(notFoundPath)) {
        res.status(404).sendFile(notFoundPath);
      } else {
        res.status(404).send('Page not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Boldfix server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Boldfix server:', err);
  process.exit(1);
});
