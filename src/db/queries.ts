import { and, desc, eq } from 'drizzle-orm';
import { db } from './index.ts';
import {
  contactMessages,
  enquiries,
  invoices,
  memberships,
  paymentSubmissions,
  professionals,
  properties,
  quotations,
  reviews,
  siteConfigs,
  tasks,
  users,
} from './schema.ts';
import {
  DEFAULT_BUSINESS_CONFIG,
  DEFAULT_FAQS,
  DEFAULT_MEMBERSHIP_PLANS,
  DEFAULT_PROJECT_SHOWCASES,
  DEFAULT_REVIEWS,
  DEFAULT_SERVICE_AREAS,
  type SiteBusinessConfig,
} from '../data/defaultSiteConfig.ts';
import {
  generateEnquiryReference,
  type MembershipPlanConfig,
  type ProjectShowcaseItem,
  type ServiceAreaCity,
} from '../utils/boldfixLogic.ts';

const DEFAULT_ADMIN_EMAILS = ['boldfixhandy@gmail.com'];

export function isAdminEmail(email: string | undefined | null): boolean {
  if (!email) return false;
  const extra = (process.env['ADMIN_EMAILS'] || '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  const all = new Set([...DEFAULT_ADMIN_EMAILS, ...extra]);
  return all.has(email.trim().toLowerCase());
}

export async function getOrCreateUser(uid: string, email: string, fullName = '') {
  try {
    const role = isAdminEmail(email) ? 'admin' : 'customer';
    const existing = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
    if (existing[0]) {
      if (existing[0].email !== email || (role === 'admin' && existing[0].role !== 'admin')) {
        const updated = await db
          .update(users)
          .set({ email, role })
          .where(eq(users.id, existing[0].id))
          .returning();
        return updated[0];
      }
      return existing[0];
    }

    const inserted = await db
      .insert(users)
      .values({
        uid,
        email,
        fullName: fullName || email.split('@')[0] || 'Homeowner',
        role,
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: { email, role },
      })
      .returning();
    return inserted[0];
  } catch (error) {
    console.error('Database user upsert failed:', error);
    throw new Error('Unable to load user profile. Please try again.', { cause: error });
  }
}

export async function updateUserProfile(
  userId: number,
  payload: { fullName: string; phone: string; preferredLanguage: 'en' | 'am' },
) {
  try {
    const updated = await db
      .update(users)
      .set({
        fullName: payload.fullName.trim().slice(0, 120),
        phone: payload.phone.trim().slice(0, 32),
        preferredLanguage: payload.preferredLanguage,
      })
      .where(eq(users.id, userId))
      .returning();
    return updated[0];
  } catch (error) {
    console.error('Failed to update user profile:', error);
    throw new Error('Unable to save profile changes.', { cause: error });
  }
}

async function getConfigByKey<T>(key: string, fallback: T): Promise<T> {
  try {
    const row = await db
      .select()
      .from(siteConfigs)
      .where(eq(siteConfigs.key, key))
      .limit(1);
    if (row[0]) {
      return row[0].valueJson as T;
    }
    await db
      .insert(siteConfigs)
      .values({ key, valueJson: fallback as unknown as Record<string, unknown> })
      .onConflictDoNothing({ target: siteConfigs.key });
    return fallback;
  } catch (error) {
    console.error(`Failed reading config key "${key}":`, error);
    return fallback;
  }
}

export async function setConfigByKey(key: string, value: unknown) {
  try {
    const result = await db
      .insert(siteConfigs)
      .values({
        key,
        valueJson: value as Record<string, unknown>,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: siteConfigs.key,
        set: {
          valueJson: value as Record<string, unknown>,
          updatedAt: new Date(),
        },
      })
      .returning();
    return result[0];
  } catch (error) {
    console.error(`Failed writing config key "${key}":`, error);
    throw new Error('Unable to save configuration.', { cause: error });
  }
}

export async function getPublicSiteData() {
  try {
    const [
      business,
      serviceAreas,
      membershipPlans,
      faqs,
      projectShowcases,
      staffList,
      reviewList,
    ] = await Promise.all([
      getConfigByKey<SiteBusinessConfig>('business', DEFAULT_BUSINESS_CONFIG),
      getConfigByKey<ServiceAreaCity[]>('service_areas', DEFAULT_SERVICE_AREAS),
      getConfigByKey<MembershipPlanConfig[]>('membership_plans', DEFAULT_MEMBERSHIP_PLANS),
      getConfigByKey<Array<{ category: string; question: string; answer: string }>>(
        'faqs',
        DEFAULT_FAQS,
      ),
      getConfigByKey<ProjectShowcaseItem[]>('project_showcases', DEFAULT_PROJECT_SHOWCASES),
      db
        .select()
        .from(professionals)
        .where(eq(professionals.isPublished, true))
        .orderBy(professionals.sortOrder, professionals.id),
      db
        .select()
        .from(reviews)
        .where(eq(reviews.published, true))
        .orderBy(desc(reviews.createdAt))
        .limit(30),
    ]);

    return {
      business,
      serviceAreas,
      membershipPlans,
      faqs,
      projectShowcases,
      professionals: staffList,
      reviews: reviewList.length > 0 ? reviewList : DEFAULT_REVIEWS,
    };
  } catch (error) {
    console.error('Failed to fetch public site data:', error);
    throw new Error('Unable to load site configuration.', { cause: error });
  }
}

export async function createBookingEnquiry(input: {
  userId?: number;
  customerName: string;
  phone: string;
  email: string;
  city: string;
  neighborhood: string;
  propertyType: string;
  propertySize: string;
  addressInstructions: string;
  serviceType: string;
  selectedServices: Array<{ categorySlug: string; categoryTitle: string; problem: string }>;
  description: string;
  priority: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
  photos: string[];
}) {
  try {
    const referenceCode = generateEnquiryReference();
    const inserted = await db
      .insert(enquiries)
      .values({
        referenceCode,
        userId: input.userId ?? null,
        customerName: input.customerName.trim().slice(0, 120),
        phone: input.phone.trim().slice(0, 32),
        email: input.email.trim().slice(0, 120),
        city: input.city.trim().slice(0, 80),
        neighborhood: input.neighborhood.trim().slice(0, 80),
        propertyType: input.propertyType.trim().slice(0, 60),
        propertySize: input.propertySize.trim().slice(0, 60),
        addressInstructions: input.addressInstructions.trim().slice(0, 500),
        serviceType: input.serviceType.trim().slice(0, 40),
        selectedServicesJson: input.selectedServices.slice(0, 14),
        description: input.description.trim().slice(0, 2000),
        priority: input.priority.trim().slice(0, 40),
        preferredDate: input.preferredDate.trim().slice(0, 32),
        preferredTime: input.preferredTime.trim().slice(0, 40),
        notes: input.notes.trim().slice(0, 1000),
        photosJson: input.photos.slice(0, 4),
        status: 'Received',
      })
      .returning();

    const enquiry = inserted[0];

    if (input.userId) {
      const primaryCategory = input.selectedServices[0]?.categorySlug || 'general-maintenance';
      const titleSummary =
        input.selectedServices.map((s) => s.categoryTitle).join(', ') || 'Home Assessment Request';
      await db.insert(tasks).values({
        userId: input.userId,
        title: `${titleSummary} (${referenceCode})`,
        categorySlug: primaryCategory,
        description: input.description.trim().slice(0, 2000),
        priority: input.priority.trim().slice(0, 40),
        status: 'Submitted',
        photosJson: input.photos.slice(0, 4),
        scheduledVisitDate: input.preferredDate.trim().slice(0, 32),
        scheduledVisitWindow: input.preferredTime.trim().slice(0, 40),
        latestUpdate: `Request ${referenceCode} received. Boldfix coordinator reviewing scope.`,
      });
    }

    return enquiry;
  } catch (error) {
    console.error('Failed creating booking enquiry:', error);
    throw new Error('Unable to submit your request right now. Please try again.', { cause: error });
  }
}

export async function createContactSubmission(input: {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}) {
  try {
    const inserted = await db
      .insert(contactMessages)
      .values({
        name: input.name.trim().slice(0, 120),
        phone: input.phone.trim().slice(0, 32),
        email: input.email.trim().slice(0, 120),
        subject: input.subject.trim().slice(0, 160),
        message: input.message.trim().slice(0, 2000),
      })
      .returning();
    return inserted[0];
  } catch (error) {
    console.error('Failed creating contact message:', error);
    throw new Error('Unable to send message right now.', { cause: error });
  }
}

export async function getUserPortalData(userId: number) {
  try {
    const [
      userProperties,
      userTasks,
      userQuotations,
      userInvoices,
      userPayments,
      userMemberships,
      userEnquiries,
    ] = await Promise.all([
      db
        .select()
        .from(properties)
        .where(eq(properties.userId, userId))
        .orderBy(desc(properties.createdAt)),
      db
        .select()
        .from(tasks)
        .where(eq(tasks.userId, userId))
        .orderBy(desc(tasks.updatedAt)),
      db
        .select()
        .from(quotations)
        .where(eq(quotations.userId, userId))
        .orderBy(desc(quotations.createdAt)),
      db
        .select()
        .from(invoices)
        .where(eq(invoices.userId, userId))
        .orderBy(desc(invoices.createdAt)),
      db
        .select()
        .from(paymentSubmissions)
        .where(eq(paymentSubmissions.userId, userId))
        .orderBy(desc(paymentSubmissions.submittedAt)),
      db
        .select()
        .from(memberships)
        .where(eq(memberships.userId, userId))
        .orderBy(desc(memberships.createdAt)),
      db
        .select()
        .from(enquiries)
        .where(eq(enquiries.userId, userId))
        .orderBy(desc(enquiries.createdAt)),
    ]);

    return {
      properties: userProperties,
      tasks: userTasks,
      quotations: userQuotations,
      invoices: userInvoices,
      payments: userPayments,
      memberships: userMemberships,
      enquiries: userEnquiries,
    };
  } catch (error) {
    console.error('Failed to fetch portal data:', error);
    throw new Error('Unable to load your customer portal.', { cause: error });
  }
}

export async function addUserProperty(
  userId: number,
  input: {
    label: string;
    city: string;
    neighborhood: string;
    propertyType: string;
    propertySize: string;
    addressInstructions: string;
  },
) {
  try {
    const inserted = await db
      .insert(properties)
      .values({
        userId,
        label: input.label.trim().slice(0, 100),
        city: input.city.trim().slice(0, 80) || 'Addis Ababa',
        neighborhood: input.neighborhood.trim().slice(0, 80),
        propertyType: input.propertyType.trim().slice(0, 60),
        propertySize: input.propertySize.trim().slice(0, 60),
        addressInstructions: input.addressInstructions.trim().slice(0, 400),
      })
      .returning();
    return inserted[0];
  } catch (error) {
    console.error('Failed adding property:', error);
    throw new Error('Unable to add property.', { cause: error });
  }
}

export async function addUserTask(
  userId: number,
  input: {
    propertyId: number | null;
    title: string;
    categorySlug: string;
    description: string;
    priority: string;
    photos: string[];
    scheduledVisitDate: string;
    scheduledVisitWindow: string;
  },
) {
  try {
    if (input.propertyId !== null) {
      const propCheck = await db
        .select({ id: properties.id })
        .from(properties)
        .where(and(eq(properties.id, input.propertyId), eq(properties.userId, userId)))
        .limit(1);
      if (!propCheck[0]) {
        throw new Error('Invalid property selection.');
      }
    }

    const inserted = await db
      .insert(tasks)
      .values({
        userId,
        propertyId: input.propertyId,
        title: input.title.trim().slice(0, 160),
        categorySlug: input.categorySlug.trim().slice(0, 60),
        description: input.description.trim().slice(0, 2000),
        priority: input.priority.trim().slice(0, 40),
        status: 'Submitted',
        photosJson: input.photos.slice(0, 4),
        scheduledVisitDate: input.scheduledVisitDate.trim().slice(0, 32),
        scheduledVisitWindow: input.scheduledVisitWindow.trim().slice(0, 40),
        latestUpdate: 'Added to your property maintenance list.',
      })
      .returning();
    return inserted[0];
  } catch (error) {
    console.error('Failed adding task:', error);
    throw new Error('Unable to save maintenance task.', { cause: error });
  }
}

export async function respondUserQuotation(
  userId: number,
  quotationId: number,
  decision: 'Approved' | 'Declined',
  customerNote: string,
) {
  try {
    const existing = await db
      .select()
      .from(quotations)
      .where(and(eq(quotations.id, quotationId), eq(quotations.userId, userId)))
      .limit(1);
    if (!existing[0]) {
      return null;
    }

    const updated = await db
      .update(quotations)
      .set({
        status: decision,
        customerNote: customerNote.trim().slice(0, 500),
        respondedAt: new Date(),
      })
      .where(and(eq(quotations.id, quotationId), eq(quotations.userId, userId)))
      .returning();

    if (decision === 'Approved') {
      const existingInvoice = await db
        .select()
        .from(invoices)
        .where(eq(invoices.quotationId, quotationId))
        .limit(1);
      if (!existingInvoice[0]) {
        const invNum = `INV-${existing[0].referenceCode.replace(/^QUO-/, '')}`;
        await db.insert(invoices).values({
          userId,
          quotationId,
          invoiceNumber: invNum,
          title: existing[0].title,
          amountEtb: existing[0].totalEtb,
          status: 'Unpaid',
          dueDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
        });
      }
    }

    return updated[0];
  } catch (error) {
    console.error('Failed updating quotation:', error);
    throw new Error('Unable to update quotation response.', { cause: error });
  }
}

export async function submitUserPaymentProof(
  userId: number,
  input: {
    invoiceId: number;
    method: string;
    amountEtb: number;
    transactionRef: string;
    receiptDataUrl: string;
    notes: string;
  },
) {
  try {
    const inv = await db
      .select()
      .from(invoices)
      .where(and(eq(invoices.id, input.invoiceId), eq(invoices.userId, userId)))
      .limit(1);
    if (!inv[0]) {
      return null;
    }

    const inserted = await db
      .insert(paymentSubmissions)
      .values({
        userId,
        invoiceId: input.invoiceId,
        method: input.method.trim().slice(0, 40),
        amountEtb: Math.max(1, Math.round(input.amountEtb)),
        transactionRef: input.transactionRef.trim().slice(0, 120),
        receiptDataUrl: input.receiptDataUrl.slice(0, 450000),
        notes: input.notes.trim().slice(0, 500),
        verificationStatus: 'Pending Verification',
      })
      .returning();

    await db
      .update(invoices)
      .set({ status: 'Verification Pending' })
      .where(eq(invoices.id, input.invoiceId));

    return inserted[0];
  } catch (error) {
    console.error('Failed submitting payment proof:', error);
    throw new Error('Unable to submit payment reference.', { cause: error });
  }
}

export async function getAdminOverview() {
  try {
    const [allEnquiries, allProfessionals, allReviews, allPayments, allContacts, allUsers] =
      await Promise.all([
        db.select().from(enquiries).orderBy(desc(enquiries.createdAt)).limit(50),
        db.select().from(professionals).orderBy(professionals.sortOrder, professionals.id),
        db.select().from(reviews).orderBy(desc(reviews.createdAt)).limit(50),
        db.select().from(paymentSubmissions).orderBy(desc(paymentSubmissions.submittedAt)).limit(50),
        db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)).limit(50),
        db
          .select({
            id: users.id,
            email: users.email,
            fullName: users.fullName,
            phone: users.phone,
            role: users.role,
          })
          .from(users)
          .orderBy(desc(users.createdAt))
          .limit(50),
      ]);

    return {
      enquiries: allEnquiries,
      professionals: allProfessionals,
      reviews: allReviews,
      payments: allPayments,
      contacts: allContacts,
      customers: allUsers,
    };
  } catch (error) {
    console.error('Failed loading admin overview:', error);
    throw new Error('Unable to load admin console data.', { cause: error });
  }
}

export async function upsertProfessionalRecord(input: {
  id?: number;
  name: string;
  roleTitle: string;
  specialization: string;
  experienceLabel: string;
  skills: string[];
  bio: string;
  photoUrl: string;
  status: string;
  isPublished: boolean;
}) {
  try {
    if (input.id) {
      const updated = await db
        .update(professionals)
        .set({
          name: input.name.trim(),
          roleTitle: input.roleTitle.trim(),
          specialization: input.specialization.trim(),
          experienceLabel: input.experienceLabel.trim(),
          skillsJson: input.skills,
          bio: input.bio.trim(),
          photoUrl: input.photoUrl.trim(),
          status: input.status.trim(),
          isPublished: input.isPublished,
        })
        .where(eq(professionals.id, input.id))
        .returning();
      return updated[0];
    }
    const inserted = await db
      .insert(professionals)
      .values({
        name: input.name.trim(),
        roleTitle: input.roleTitle.trim(),
        specialization: input.specialization.trim(),
        experienceLabel: input.experienceLabel.trim(),
        skillsJson: input.skills,
        bio: input.bio.trim(),
        photoUrl: input.photoUrl.trim(),
        status: input.status.trim(),
        isPublished: input.isPublished,
      })
      .returning();
    return inserted[0];
  } catch (error) {
    console.error('Failed saving professional:', error);
    throw new Error('Unable to save professional profile.', { cause: error });
  }
}

export async function deleteProfessionalRecord(id: number) {
  try {
    await db.delete(professionals).where(eq(professionals.id, id));
  } catch (error) {
    console.error('Failed deleting professional:', error);
    throw new Error('Unable to remove professional profile.', { cause: error });
  }
}

export async function createReviewRecord(input: {
  customerName: string;
  neighborhood: string;
  city: string;
  rating: number;
  content: string;
  serviceCategory: string;
  photoUrl?: string;
  isVerified: boolean;
  published: boolean;
}) {
  try {
    const inserted = await db
      .insert(reviews)
      .values({
        customerName: input.customerName.trim(),
        neighborhood: input.neighborhood.trim(),
        city: input.city.trim() || 'Addis Ababa',
        rating: Math.min(5, Math.max(1, Math.round(input.rating))),
        content: input.content.trim(),
        serviceCategory: input.serviceCategory.trim(),
        photoUrl: (input.photoUrl || '').trim(),
        isVerified: input.isVerified,
        published: input.published,
      })
      .returning();
    return inserted[0];
  } catch (error) {
    console.error('Failed creating review:', error);
    throw new Error('Unable to save review.', { cause: error });
  }
}

export async function deleteReviewRecord(id: number) {
  try {
    await db.delete(reviews).where(eq(reviews.id, id));
  } catch (error) {
    console.error('Failed deleting review:', error);
    throw new Error('Unable to delete review.', { cause: error });
  }
}

export async function updateEnquiryAdmin(
  id: number,
  payload: { status: string; assignedProfessionalName: string },
) {
  try {
    const updated = await db
      .update(enquiries)
      .set({
        status: payload.status.trim(),
        assignedProfessionalName: payload.assignedProfessionalName.trim(),
      })
      .where(eq(enquiries.id, id))
      .returning();
    return updated[0];
  } catch (error) {
    console.error('Failed updating enquiry:', error);
    throw new Error('Unable to update enquiry status.', { cause: error });
  }
}

export async function createCustomerQuotationAdmin(input: {
  userId: number;
  title: string;
  scopeSummary: string;
  lineItems: Array<{ label: string; amountEtb: number }>;
}) {
  try {
    const totalEtb = input.lineItems.reduce((sum, item) => sum + Math.max(0, Math.round(item.amountEtb)), 0);
    const ref = `QUO-${Date.now().toString().slice(-6)}`;
    const inserted = await db
      .insert(quotations)
      .values({
        userId: input.userId,
        referenceCode: ref,
        title: input.title.trim(),
        scopeSummary: input.scopeSummary.trim(),
        lineItemsJson: input.lineItems,
        totalEtb,
        status: 'Pending Review',
      })
      .returning();
    return inserted[0];
  } catch (error) {
    console.error('Failed creating quotation:', error);
    throw new Error('Unable to create quotation.', { cause: error });
  }
}

export async function verifyPaymentAdmin(
  paymentId: number,
  decision: 'Verified' | 'Rejected',
  adminNote: string,
) {
  try {
    const existing = await db
      .select()
      .from(paymentSubmissions)
      .where(eq(paymentSubmissions.id, paymentId))
      .limit(1);
    if (!existing[0]) return null;

    const updatedPayment = await db
      .update(paymentSubmissions)
      .set({
        verificationStatus: decision,
        adminNote: adminNote.trim().slice(0, 400),
        verifiedAt: new Date(),
      })
      .where(eq(paymentSubmissions.id, paymentId))
      .returning();

    const invoiceRows = await db
      .select()
      .from(invoices)
      .where(eq(invoices.id, existing[0].invoiceId))
      .limit(1);
    if (invoiceRows[0]) {
      const verifiedPayments = await db
        .select()
        .from(paymentSubmissions)
        .where(
          and(
            eq(paymentSubmissions.invoiceId, invoiceRows[0].id),
            eq(paymentSubmissions.verificationStatus, 'Verified'),
          ),
        );
      const totalVerified = verifiedPayments.reduce((sum, p) => sum + p.amountEtb, 0);
      const net = Math.max(0, totalVerified - invoiceRows[0].refundedEtb);
      const nextStatus =
        net >= invoiceRows[0].amountEtb
          ? 'Paid'
          : net > 0
            ? 'Partially Paid'
            : 'Unpaid';

      await db
        .update(invoices)
        .set({
          paidVerifiedEtb: totalVerified,
          status: nextStatus,
        })
        .where(eq(invoices.id, invoiceRows[0].id));
    }

    return updatedPayment[0];
  } catch (error) {
    console.error('Failed verifying payment:', error);
    throw new Error('Unable to verify payment.', { cause: error });
  }
}
