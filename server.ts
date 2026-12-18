import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import {
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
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
    try {
      const data = await getPublicSiteData();
      res.json(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to load site data';
      res.status(500).json({ error: message });
    }
  });

  // Public Booking / Enquiry submission (optionally attached to authenticated user)
  app.post('/api/enquiries', optionalAuth, async (req: AuthRequest, res) => {
    try {
      const body = req.body ?? {};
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

      const created = await createBookingEnquiry({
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
      });

      res.status(201).json({ enquiry: created });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to submit booking request';
      res.status(500).json({ error: message });
    }
  });

  // Public Contact Form
  app.post('/api/contact', async (req, res) => {
    try {
      const body = req.body ?? {};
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

      res.status(201).json({ contact: saved });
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
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const fallback = path.join(distDir, '200.html');
      res.sendFile(
        fs.existsSync(fallback) ? fallback : path.join(distDir, 'index.html'),
      );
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
