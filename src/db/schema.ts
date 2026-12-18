import { relations } from 'drizzle-orm';
import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  fullName: text('full_name').notNull().default(''),
  phone: text('phone').notNull().default(''),
  role: text('role').notNull().default('customer'), // 'customer' | 'admin'
  preferredLanguage: text('preferred_language').notNull().default('en'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const properties = pgTable('properties', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id)
    .notNull(),
  label: text('label').notNull(),
  city: text('city').notNull().default('Addis Ababa'),
  neighborhood: text('neighborhood').notNull(),
  propertyType: text('property_type').notNull(),
  propertySize: text('property_size').notNull().default(''),
  addressInstructions: text('address_instructions').notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const siteConfigs = pgTable('site_configs', {
  id: serial('id').primaryKey(),
  key: text('key').notNull().unique(),
  valueJson: jsonb('value_json').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const professionals = pgTable('professionals', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  roleTitle: text('role_title').notNull(),
  specialization: text('specialization').notNull(),
  experienceLabel: text('experience_label').notNull(),
  skillsJson: jsonb('skills_json').$type<string[]>().notNull().default([]),
  bio: text('bio').notNull(),
  photoUrl: text('photo_url').notNull().default(''),
  status: text('status').notNull().default('Active'),
  isPublished: boolean('is_published').notNull().default(true),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const reviews = pgTable('reviews', {
  id: serial('id').primaryKey(),
  customerName: text('customer_name').notNull(),
  neighborhood: text('neighborhood').notNull(),
  city: text('city').notNull().default('Addis Ababa'),
  rating: integer('rating').notNull().default(5),
  content: text('content').notNull(),
  serviceCategory: text('service_category').notNull().default('General Home Maintenance'),
  photoUrl: text('photo_url').notNull().default(''),
  isVerified: boolean('is_verified').notNull().default(true),
  published: boolean('published').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const enquiries = pgTable('enquiries', {
  id: serial('id').primaryKey(),
  referenceCode: text('reference_code').notNull().unique(),
  userId: integer('user_id').references(() => users.id),
  customerName: text('customer_name').notNull(),
  phone: text('phone').notNull(),
  email: text('email').notNull().default(''),
  city: text('city').notNull().default('Addis Ababa'),
  neighborhood: text('neighborhood').notNull(),
  propertyType: text('property_type').notNull(),
  propertySize: text('property_size').notNull().default(''),
  addressInstructions: text('address_instructions').notNull().default(''),
  serviceType: text('service_type').notNull(), // 'individual' | 'assessment' | 'membership' | 'project'
  selectedServicesJson: jsonb('selected_services_json')
    .$type<Array<{ categorySlug: string; categoryTitle: string; problem: string }>>()
    .notNull()
    .default([]),
  description: text('description').notNull(),
  priority: text('priority').notNull().default('Standard'),
  preferredDate: text('preferred_date').notNull().default(''),
  preferredTime: text('preferred_time').notNull().default(''),
  notes: text('notes').notNull().default(''),
  photosJson: jsonb('photos_json').$type<string[]>().notNull().default([]),
  status: text('status').notNull().default('Received'),
  assignedProfessionalName: text('assigned_professional_name').notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const tasks = pgTable('tasks', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id)
    .notNull(),
  propertyId: integer('property_id').references(() => properties.id),
  title: text('title').notNull(),
  categorySlug: text('category_slug').notNull(),
  description: text('description').notNull().default(''),
  priority: text('priority').notNull().default('Standard'),
  status: text('status').notNull().default('Submitted'),
  photosJson: jsonb('photos_json').$type<string[]>().notNull().default([]),
  assignedProfessionalName: text('assigned_professional_name').notNull().default(''),
  scheduledVisitDate: text('scheduled_visit_date').notNull().default(''),
  scheduledVisitWindow: text('scheduled_visit_window').notNull().default(''),
  latestUpdate: text('latest_update').notNull().default('Logged in your Boldfix task list.'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const quotations = pgTable('quotations', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id)
    .notNull(),
  taskId: integer('task_id').references(() => tasks.id),
  referenceCode: text('reference_code').notNull().unique(),
  title: text('title').notNull(),
  scopeSummary: text('scope_summary').notNull(),
  lineItemsJson: jsonb('line_items_json')
    .$type<Array<{ label: string; amountEtb: number }>>()
    .notNull()
    .default([]),
  totalEtb: integer('total_etb').notNull(),
  status: text('status').notNull().default('Pending Review'), // 'Pending Review' | 'Approved' | 'Declined'
  customerNote: text('customer_note').notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  respondedAt: timestamp('responded_at'),
});

export const invoices = pgTable('invoices', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id)
    .notNull(),
  quotationId: integer('quotation_id').references(() => quotations.id),
  invoiceNumber: text('invoice_number').notNull().unique(),
  title: text('title').notNull(),
  amountEtb: integer('amount_etb').notNull(),
  paidVerifiedEtb: integer('paid_verified_etb').notNull().default(0),
  refundedEtb: integer('refunded_etb').notNull().default(0),
  status: text('status').notNull().default('Unpaid'), // 'Unpaid' | 'Verification Pending' | 'Partially Paid' | 'Paid' | 'Refunded'
  dueDate: text('due_date').notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const paymentSubmissions = pgTable('payment_submissions', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id)
    .notNull(),
  invoiceId: integer('invoice_id')
    .references(() => invoices.id)
    .notNull(),
  method: text('method').notNull(), // 'Telebirr' | 'CBE Birr' | 'Bank Transfer'
  amountEtb: integer('amount_etb').notNull(),
  transactionRef: text('transaction_ref').notNull(),
  receiptDataUrl: text('receipt_data_url').notNull().default(''),
  notes: text('notes').notNull().default(''),
  verificationStatus: text('verification_status').notNull().default('Pending Verification'), // 'Pending Verification' | 'Verified' | 'Rejected'
  adminNote: text('admin_note').notNull().default(''),
  submittedAt: timestamp('submitted_at').defaultNow().notNull(),
  verifiedAt: timestamp('verified_at'),
});

export const memberships = pgTable('memberships', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id)
    .notNull(),
  planId: text('plan_id').notNull(),
  planName: text('plan_name').notNull(),
  status: text('status').notNull().default('Enquiry'),
  visitsTotal: integer('visits_total').notNull().default(0),
  visitsUsed: integer('visits_used').notNull().default(0),
  priceEtb: integer('price_etb').notNull().default(0),
  billingCycle: text('billing_cycle').notNull().default('Annual'),
  renewalDate: text('renewal_date').notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const contactMessages = pgTable('contact_messages', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  phone: text('phone').notNull(),
  email: text('email').notNull().default(''),
  subject: text('subject').notNull(),
  message: text('message').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ many }) => ({
  properties: many(properties),
  tasks: many(tasks),
  quotations: many(quotations),
  invoices: many(invoices),
  memberships: many(memberships),
}));
