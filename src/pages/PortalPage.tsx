import { useCallback, useEffect, useState } from 'react';
import {
  Building2,
  Calendar,
  Check,
  CreditCard,
  FileText,
  ImagePlus,
  LogOut,
  MessageCircle,
  Plus,
  Settings,
  Wrench,
} from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { SERVICE_CATEGORIES } from '../data/servicesCatalog.ts';
import { authFetch, logOut } from '../lib/firebase.ts';
import {
  buildWhatsAppUrl,
  calculateInvoiceSummary,
  formatEtb,
} from '../utils/boldfixLogic.ts';

interface PortalProperty {
  id: number;
  label: string;
  city: string;
  neighborhood: string;
  propertyType: string;
  propertySize: string;
  addressInstructions: string;
}

interface PortalTask {
  id: number;
  propertyId: number | null;
  title: string;
  categorySlug: string;
  description: string;
  priority: string;
  status: string;
  photosJson: string[];
  assignedProfessionalName: string;
  scheduledVisitDate: string;
  scheduledVisitWindow: string;
  latestUpdate: string;
  createdAt: string;
}

interface PortalQuotation {
  id: number;
  referenceCode: string;
  title: string;
  scopeSummary: string;
  lineItemsJson: Array<{ label: string; amountEtb: number }>;
  totalEtb: number;
  status: string;
  customerNote: string;
  createdAt: string;
}

interface PortalInvoice {
  id: number;
  invoiceNumber: string;
  title: string;
  amountEtb: number;
  paidVerifiedEtb: number;
  refundedEtb: number;
  status: string;
  dueDate: string;
}

interface PortalPayment {
  id: number;
  invoiceId: number;
  method: string;
  amountEtb: number;
  transactionRef: string;
  verificationStatus: string;
  adminNote: string;
  submittedAt: string;
}

interface PortalMembership {
  id: number;
  planName: string;
  status: string;
  visitsTotal: number;
  visitsUsed: number;
  priceEtb: number;
  billingCycle: string;
  renewalDate: string;
}

export function PortalPage() {
  const { authUser, authReady, navigate, siteData, isAdmin, language, setLanguage } = useApp();
  const { business, serviceAreas } = siteData;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<
    'overview' | 'properties' | 'tasks' | 'quotations' | 'payments' | 'profile'
  >('overview');

  const [profile, setProfile] = useState({
    fullName: '',
    email: '',
    phone: '',
    preferredLanguage: 'en' as 'en' | 'am',
  });
  const [properties, setProperties] = useState<PortalProperty[]>([]);
  const [tasks, setTasks] = useState<PortalTask[]>([]);
  const [quotations, setQuotations] = useState<PortalQuotation[]>([]);
  const [invoices, setInvoices] = useState<PortalInvoice[]>([]);
  const [payments, setPayments] = useState<PortalPayment[]>([]);
  const [memberships, setMemberships] = useState<PortalMembership[]>([]);

  // Form states
  const [propForm, setPropForm] = useState({
    label: '',
    city: 'Addis Ababa',
    neighborhood: 'Bole',
    propertyType: 'Apartment',
    propertySize: '',
    addressInstructions: '',
  });
  const [taskForm, setTaskForm] = useState({
    propertyId: '',
    title: '',
    categorySlug: SERVICE_CATEGORIES[0].slug,
    description: '',
    priority: 'Standard',
    scheduledVisitDate: '',
    scheduledVisitWindow: 'Morning (8:30 AM – 12:00 PM)',
    photos: [] as string[],
  });
  const [payForm, setPayForm] = useState({
    invoiceId: '',
    method: 'Telebirr',
    amountEtb: '',
    transactionRef: '',
    receiptDataUrl: '',
    notes: '',
  });
  const [statusNotice, setStatusNotice] = useState('');

  const loadPortal = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await authFetch('/api/portal/me');
      const json = (await res.json()) as {
        user?: typeof profile;
        properties?: PortalProperty[];
        tasks?: PortalTask[];
        quotations?: PortalQuotation[];
        invoices?: PortalInvoice[];
        payments?: PortalPayment[];
        memberships?: PortalMembership[];
        error?: string;
      };
      if (!res.ok) {
        setError(json.error || 'Unable to load customer portal.');
        return;
      }
      if (json.user) {
        setProfile({
          fullName: json.user.fullName || '',
          email: json.user.email || '',
          phone: json.user.phone || '',
          preferredLanguage: json.user.preferredLanguage === 'am' ? 'am' : 'en',
        });
      }
      setProperties(json.properties || []);
      setTasks(json.tasks || []);
      setQuotations(json.quotations || []);
      setInvoices(json.invoices || []);
      setPayments(json.payments || []);
      setMemberships(json.memberships || []);
    } catch {
      setError('Unable to reach server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authReady && !authUser) {
      navigate('/login');
      return;
    }
    if (authReady && authUser) {
      void loadPortal();
    }
  }, [authReady, authUser, navigate, loadPortal]);

  const handleAddProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusNotice('');
    setError('');
    const res = await authFetch('/api/portal/properties', {
      method: 'POST',
      body: JSON.stringify(propForm),
    });
    const json = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(json.error || 'Could not add property.');
      return;
    }
    setPropForm({
      label: '',
      city: 'Addis Ababa',
      neighborhood: 'Bole',
      propertyType: 'Apartment',
      propertySize: '',
      addressInstructions: '',
    });
    setStatusNotice('Property saved to your Boldfix record.');
    await loadPortal();
  };

  const handleTaskPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      if (result) setTaskForm((prev) => ({ ...prev, photos: [...prev.photos, result].slice(0, 3) }));
    };
    reader.readAsDataURL(file);
  };

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusNotice('');
    setError('');
    const res = await authFetch('/api/portal/tasks', {
      method: 'POST',
      body: JSON.stringify({
        ...taskForm,
        propertyId: taskForm.propertyId ? Number(taskForm.propertyId) : null,
      }),
    });
    const json = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(json.error || 'Could not add task.');
      return;
    }
    setTaskForm({
      propertyId: '',
      title: '',
      categorySlug: SERVICE_CATEGORIES[0].slug,
      description: '',
      priority: 'Standard',
      scheduledVisitDate: '',
      scheduledVisitWindow: 'Morning (8:30 AM – 12:00 PM)',
      photos: [],
    });
    setStatusNotice('Maintenance task added.');
    await loadPortal();
  };

  const handleQuotationDecision = async (id: number, decision: 'Approved' | 'Declined') => {
    setError('');
    setStatusNotice('');
    const res = await authFetch(`/api/portal/quotations/${id}/respond`, {
      method: 'POST',
      body: JSON.stringify({ decision }),
    });
    if (!res.ok) {
      setError('Unable to update quotation.');
      return;
    }
    setStatusNotice(
      decision === 'Approved'
        ? 'Quotation approved and ETB invoice generated under Invoices & Payments.'
        : 'Quotation declined.',
    );
    await loadPortal();
  };

  const handlePaymentProofSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setStatusNotice('');
    const res = await authFetch('/api/portal/payments', {
      method: 'POST',
      body: JSON.stringify({
        invoiceId: Number(payForm.invoiceId),
        method: payForm.method,
        amountEtb: Number(payForm.amountEtb),
        transactionRef: payForm.transactionRef,
        receiptDataUrl: payForm.receiptDataUrl,
        notes: payForm.notes,
      }),
    });
    const json = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(json.error || 'Could not submit payment proof.');
      return;
    }
    setPayForm({
      invoiceId: '',
      method: 'Telebirr',
      amountEtb: '',
      transactionRef: '',
      receiptDataUrl: '',
      notes: '',
    });
    setStatusNotice(
      'Payment reference submitted. Status is Pending Verification until confirmed by Boldfix accounts.',
    );
    await loadPortal();
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setStatusNotice('');
    const res = await authFetch('/api/portal/profile', {
      method: 'PUT',
      body: JSON.stringify(profile),
    });
    const json = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(json.error || 'Could not update profile.');
      return;
    }
    setLanguage(profile.preferredLanguage);
    setStatusNotice('Profile updated.');
  };

  const totalOutstanding = invoices.reduce(
    (sum, inv) => sum + calculateInvoiceSummary(inv).outstandingEtb,
    0,
  );

  const whatsappSupportUrl = buildWhatsAppUrl(business.whatsappNumber, {
    customerName: profile.fullName || authUser?.email || '',
    templatePrefix: 'Hello Boldfix Support, I need assistance regarding my Customer Portal.',
  });

  if (!authReady || loading) {
    return (
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 space-y-6">
        <div className="h-8 w-64 bg-[#EAE3D5] rounded-lg animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 bg-[#EAE3D5] rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-10 lg:py-14 space-y-8">
      {/* Top Portal Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#0F1B2D]/12">
        <div>
          <p className="text-xs font-semibold text-[#B45309]">Customer Home Portal</p>
          <h1 className="font-serif text-3xl text-[#0F1B2D]">
            Welcome, {profile.fullName || authUser?.email}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/book')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#15325B]"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>New Service Request</span>
          </button>
          {isAdmin && (
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5820D] text-[#0F1B2D] text-xs font-semibold"
            >
              <Settings className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Admin Console</span>
            </button>
          )}
          <button
            type="button"
            onClick={async () => {
              await logOut();
              navigate('/');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#0F1B2D]/20 bg-white text-xs font-semibold text-[#0F1B2D]"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-800">
          {error}
        </div>
      )}
      {statusNotice && (
        <div role="status" className="rounded-xl bg-[#0B1F3A]/10 border border-[#0B1F3A]/20 p-4 text-sm text-[#0B1F3A] font-medium">
          {statusNotice}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#EFEAE0] w-fit">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'properties', label: `Properties (${properties.length})` },
          { id: 'tasks', label: `Tasks & Visits (${tasks.length})` },
          { id: 'quotations', label: `Quotations (${quotations.length})` },
          { id: 'payments', label: `Invoices & Payments (${invoices.length})` },
          { id: 'profile', label: 'Profile & Support' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-white text-[#0B1F3A] shadow-sm'
                : 'text-[#0F1B2D]/70 hover:text-[#0F1B2D]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Building2, label: 'Properties Registered', val: String(properties.length) },
              { icon: Wrench, label: 'Tracked Maintenance Tasks', val: String(tasks.length) },
              {
                icon: FileText,
                label: 'Quotations Pending Review',
                val: String(quotations.filter((q) => q.status === 'Pending Review').length),
              },
              {
                icon: CreditCard,
                label: 'Outstanding Balance',
                val: totalOutstanding > 0 ? formatEtb(totalOutstanding) : 'ETB 0',
              },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div
                  key={kpi.label}
                  className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-5 space-y-2"
                >
                  <Icon className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
                  <p className="text-xs text-[#0F1B2D]/65">{kpi.label}</p>
                  <p className="font-mono text-2xl font-semibold text-[#0F1B2D] tabular-nums">
                    {kpi.val}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl text-[#0F1B2D]">Recent Tasks &amp; Visits</h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('tasks')}
                  className="text-xs font-semibold text-[#0B1F3A] hover:underline"
                >
                  Manage all →
                </button>
              </div>
              {tasks.length === 0 ? (
                <p className="text-sm text-[#0F1B2D]/65">
                  No tasks logged yet. Add a maintenance task or submit a booking request.
                </p>
              ) : (
                <ul className="divide-y divide-[#0F1B2D]/10">
                  {tasks.slice(0, 4).map((task) => (
                    <li key={task.id} className="py-3 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-[#0F1B2D]">{task.title}</p>
                        <p className="text-xs text-[#0F1B2D]/65 mt-0.5">{task.latestUpdate}</p>
                      </div>
                      <span className="text-xs font-medium text-[#0B1F3A] shrink-0">
                        {task.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-2xl bg-[#0B1F3A] text-[#F9F7F2] p-6 space-y-4">
              <h2 className="font-serif text-xl">Membership &amp; Home Care</h2>
              {memberships.length > 0 ? (
                memberships.map((m) => (
                  <div key={m.id} className="space-y-1.5 text-sm">
                    <p className="font-semibold text-[#F5820D]">{m.planName}</p>
                    <p>
                      Status: {m.status} · Visits used: {m.visitsUsed} / {m.visitsTotal}
                    </p>
                  </div>
                ))
              ) : (
                <div className="space-y-3 text-sm text-[#F9F7F2]/80">
                  <p>
                    You are currently using Boldfix on an individual service basis. Explore Home Care
                    plans if you want regular scheduled visits.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/pricing')}
                    className="px-4 py-2 rounded-full bg-[#F9F7F2] text-[#0B1F3A] text-xs font-semibold"
                  >
                    Compare Home Care Plans
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* PROPERTIES */}
      {activeTab === 'properties' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 rounded-2xl bg-white border border-[#0F1B2D]/12 p-6 space-y-4">
            <h2 className="font-serif text-2xl text-[#0F1B2D]">Register a Property</h2>
            <form onSubmit={handleAddProperty} className="space-y-3.5">
              <div>
                <label htmlFor="prop-label" className="block text-xs font-semibold mb-1">
                  Property Label *
                </label>
                <input
                  id="prop-label"
                  required
                  value={propForm.label}
                  onChange={(e) => setPropForm((p) => ({ ...p, label: e.target.value }))}
                  placeholder="e.g. Family Home - Bole"
                  className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="prop-city" className="block text-xs font-semibold mb-1">
                    City
                  </label>
                  <select
                    id="prop-city"
                    value={propForm.city}
                    onChange={(e) => setPropForm((p) => ({ ...p, city: e.target.value }))}
                    className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                  >
                    {serviceAreas.map((a) => (
                      <option key={a.city} value={a.city}>
                        {a.city}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="prop-neigh" className="block text-xs font-semibold mb-1">
                    Neighborhood *
                  </label>
                  <input
                    id="prop-neigh"
                    required
                    value={propForm.neighborhood}
                    onChange={(e) => setPropForm((p) => ({ ...p, neighborhood: e.target.value }))}
                    className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="prop-type" className="block text-xs font-semibold mb-1">
                    Type
                  </label>
                  <select
                    id="prop-type"
                    value={propForm.propertyType}
                    onChange={(e) => setPropForm((p) => ({ ...p, propertyType: e.target.value }))}
                    className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                  >
                    <option value="Apartment">Apartment</option>
                    <option value="Standalone Villa">Standalone Villa</option>
                    <option value="Townhouse">Townhouse</option>
                    <option value="Office">Office</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="prop-size" className="block text-xs font-semibold mb-1">
                    Size (optional)
                  </label>
                  <input
                    id="prop-size"
                    value={propForm.propertySize}
                    onChange={(e) => setPropForm((p) => ({ ...p, propertySize: e.target.value }))}
                    placeholder="e.g. 3 bedrooms"
                    className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="prop-addr" className="block text-xs font-semibold mb-1">
                  Location / Gate Instructions
                </label>
                <textarea
                  id="prop-addr"
                  rows={2}
                  value={propForm.addressInstructions}
                  onChange={(e) =>
                    setPropForm((p) => ({ ...p, addressInstructions: e.target.value }))
                  }
                  className="w-full p-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold"
              >
                Save Property
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-serif text-2xl text-[#0F1B2D]">Your Registered Properties</h2>
            {properties.length === 0 ? (
              <div className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-8 text-sm text-[#0F1B2D]/70">
                No properties registered yet. Add your residence on the left to organize tasks by
                location.
              </div>
            ) : (
              properties.map((prop) => (
                <div
                  key={prop.id}
                  className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-6 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl text-[#0F1B2D]">{prop.label}</h3>
                    <span className="text-xs font-medium text-[#0B1F3A]">{prop.propertyType}</span>
                  </div>
                  <p className="text-sm text-[#0F1B2D]/75">
                    {prop.neighborhood}, {prop.city}
                    {prop.propertySize ? ` · ${prop.propertySize}` : ''}
                  </p>
                  {prop.addressInstructions && (
                    <p className="text-xs text-[#0F1B2D]/65">{prop.addressInstructions}</p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TASKS & VISITS */}
      {activeTab === 'tasks' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 rounded-2xl bg-white border border-[#0F1B2D]/12 p-6 space-y-4">
            <h2 className="font-serif text-2xl text-[#0F1B2D]">Add Maintenance Task</h2>
            <form onSubmit={handleAddTask} className="space-y-3.5">
              <div>
                <label htmlFor="task-title" className="block text-xs font-semibold mb-1">
                  Task Summary *
                </label>
                <input
                  id="task-title"
                  required
                  value={taskForm.title}
                  onChange={(e) => setTaskForm((t) => ({ ...t, title: e.target.value }))}
                  placeholder="e.g. Repair bedroom door latch"
                  className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="task-cat" className="block text-xs font-semibold mb-1">
                    Category
                  </label>
                  <select
                    id="task-cat"
                    value={taskForm.categorySlug}
                    onChange={(e) => setTaskForm((t) => ({ ...t, categorySlug: e.target.value }))}
                    className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                  >
                    {SERVICE_CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="task-prop" className="block text-xs font-semibold mb-1">
                    Property
                  </label>
                  <select
                    id="task-prop"
                    value={taskForm.propertyId}
                    onChange={(e) => setTaskForm((t) => ({ ...t, propertyId: e.target.value }))}
                    className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                  >
                    <option value="">General / Unassigned</option>
                    {properties.map((p) => (
                      <option key={p.id} value={String(p.id)}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="task-desc" className="block text-xs font-semibold mb-1">
                  Details
                </label>
                <textarea
                  id="task-desc"
                  rows={2}
                  value={taskForm.description}
                  onChange={(e) => setTaskForm((t) => ({ ...t, description: e.target.value }))}
                  className="w-full p-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="task-date" className="block text-xs font-semibold mb-1">
                    Preferred Visit Date
                  </label>
                  <input
                    id="task-date"
                    type="date"
                    value={taskForm.scheduledVisitDate}
                    onChange={(e) =>
                      setTaskForm((t) => ({ ...t, scheduledVisitDate: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="task-prio" className="block text-xs font-semibold mb-1">
                    Priority
                  </label>
                  <select
                    id="task-prio"
                    value={taskForm.priority}
                    onChange={(e) => setTaskForm((t) => ({ ...t, priority: e.target.value }))}
                    className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                  >
                    <option value="Standard">Standard</option>
                    <option value="Time-Sensitive">Time-Sensitive</option>
                    <option value="Flexible">Flexible</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="portal-task-photo"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-dashed border-[#0B1F3A]/35 bg-[#F9F7F2] text-xs font-semibold text-[#0B1F3A] cursor-pointer"
                >
                  <ImagePlus className="w-4 h-4" aria-hidden="true" />
                  <span>Attach Task Photo ({taskForm.photos.length}/3)</span>
                  <input
                    id="portal-task-photo"
                    type="file"
                    accept="image/*"
                    onChange={handleTaskPhoto}
                    className="sr-only"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold"
              >
                Log Task
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-serif text-2xl text-[#0F1B2D]">Maintenance History &amp; Schedule</h2>
            {tasks.length === 0 ? (
              <div className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-8 text-sm text-[#0F1B2D]/70">
                No tasks recorded yet.
              </div>
            ) : (
              tasks.map((task) => (
                <div
                  key={task.id}
                  className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-6 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-xl text-[#0F1B2D]">{task.title}</h3>
                    <span className="text-xs font-semibold text-[#0B1F3A] shrink-0">
                      {task.status}
                    </span>
                  </div>
                  {task.description && (
                    <p className="text-sm text-[#0F1B2D]/75">{task.description}</p>
                  )}
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#0F1B2D]/65 pt-1">
                    <span>Priority: {task.priority}</span>
                    {task.assignedProfessionalName && (
                      <span>Technician: {task.assignedProfessionalName}</span>
                    )}
                    {task.scheduledVisitDate && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {task.scheduledVisitDate} ({task.scheduledVisitWindow})
                        </span>
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#0B1F3A] pt-2 border-t border-[#0F1B2D]/8">
                    Update: {task.latestUpdate}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* QUOTATIONS */}
      {activeTab === 'quotations' && (
        <div className="space-y-4">
          <h2 className="font-serif text-2xl text-[#0F1B2D]">ETB Quotations</h2>
          {quotations.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-8 text-sm text-[#0F1B2D]/70">
              No quotations issued yet. Once Boldfix scopes a request, itemized ETB quotations
              appear here for your approval.
            </div>
          ) : (
            quotations.map((q) => (
              <div
                key={q.id}
                className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs text-[#B45309]">{q.referenceCode}</p>
                    <h3 className="font-serif text-2xl text-[#0F1B2D]">{q.title}</h3>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-xl font-semibold text-[#0F1B2D] tabular-nums">
                      {formatEtb(q.totalEtb)}
                    </p>
                    <p className="text-xs text-[#0B1F3A] font-medium">{q.status}</p>
                  </div>
                </div>
                <p className="text-sm text-[#0F1B2D]/75">{q.scopeSummary}</p>
                <div className="divide-y divide-[#0F1B2D]/10 border-y border-[#0F1B2D]/10 text-sm">
                  {q.lineItemsJson.map((item, idx) => (
                    <div key={idx} className="py-2 flex justify-between">
                      <span>{item.label}</span>
                      <span className="font-mono tabular-nums">{formatEtb(item.amountEtb)}</span>
                    </div>
                  ))}
                </div>
                {q.status === 'Pending Review' && (
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => handleQuotationDecision(q.id, 'Approved')}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold"
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Approve Quotation</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuotationDecision(q.id, 'Declined')}
                      className="px-5 py-2.5 rounded-full border border-[#0F1B2D]/20 text-xs font-semibold"
                    >
                      Decline
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* INVOICES & ETHIOPIAN PAYMENTS */}
      {activeTab === 'payments' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <h2 className="font-serif text-2xl text-[#0F1B2D]">Invoices (ETB)</h2>
              {invoices.length === 0 ? (
                <div className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-8 text-sm text-[#0F1B2D]/70">
                  No invoices generated yet. Approved quotations create payable ETB invoices here.
                </div>
              ) : (
                invoices.map((inv) => {
                  const summary = calculateInvoiceSummary(inv);
                  return (
                    <div
                      key={inv.id}
                      className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-6 space-y-3"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-mono text-xs text-[#B45309]">{inv.invoiceNumber}</p>
                          <h3 className="font-serif text-xl text-[#0F1B2D]">{inv.title}</h3>
                        </div>
                        <span className="text-xs font-semibold text-[#0B1F3A]">{inv.status}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#0F1B2D]/10 text-xs">
                        <div>
                          <span className="text-[#0F1B2D]/60 block">Total</span>
                          <span className="font-mono font-semibold tabular-nums">
                            {formatEtb(summary.amountEtb)}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#0F1B2D]/60 block">Verified Paid</span>
                          <span className="font-mono font-semibold tabular-nums">
                            {formatEtb(summary.paidVerifiedEtb)}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#0F1B2D]/60 block">Outstanding</span>
                          <span className="font-mono font-semibold tabular-nums text-[#B45309]">
                            {summary.outstandingEtb > 0
                              ? formatEtb(summary.outstandingEtb)
                              : 'ETB 0'}
                          </span>
                        </div>
                      </div>
                      {summary.refundedEtb > 0 && (
                        <p className="text-xs text-[#0F1B2D]/70">
                          Refunded record: {formatEtb(summary.refundedEtb)}
                        </p>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Payment Submissions History */}
            {payments.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-serif text-xl text-[#0F1B2D]">Payment Records</h3>
                <div className="rounded-2xl bg-white border border-[#0F1B2D]/12 divide-y divide-[#0F1B2D]/10">
                  {payments.map((p) => (
                    <div key={p.id} className="p-4 flex items-center justify-between gap-4 text-sm">
                      <div>
                        <p className="font-semibold text-[#0F1B2D]">
                          {p.method} · <span className="font-mono">{p.transactionRef}</span>
                        </p>
                        <p className="text-xs text-[#0F1B2D]/65">
                          Submitted {new Date(p.submittedAt).toLocaleDateString()}
                          {p.adminNote ? ` · Note: ${p.adminNote}` : ''}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-mono font-semibold tabular-nums">
                          {formatEtb(p.amountEtb)}
                        </p>
                        <p className="text-xs font-medium text-[#0B1F3A]">
                          {p.verificationStatus}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Ethiopian Payment Submission Workflow */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-[#F3EFE6] border border-[#0F1B2D]/12 p-6 space-y-3 text-xs">
              <h3 className="font-serif text-xl text-[#0F1B2D]">Ethiopian Payment Instructions</h3>
              <p className="text-[#0F1B2D]/75">{business.paymentInstructions.verificationNote}</p>
              <div className="space-y-2 pt-2 border-t border-[#0F1B2D]/10">
                <p>
                  <strong>{business.paymentInstructions.telebirrLabel}:</strong>{' '}
                  {business.paymentInstructions.telebirrAccount}
                </p>
                <p>
                  <strong>{business.paymentInstructions.cbeBirrLabel}:</strong>{' '}
                  {business.paymentInstructions.cbeBirrAccount}
                </p>
                <p>
                  <strong>{business.paymentInstructions.bankTransferLabel}:</strong>{' '}
                  {business.paymentInstructions.bankAccountDetails}
                </p>
              </div>
            </div>

            <form
              onSubmit={handlePaymentProofSubmit}
              className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-6 space-y-3.5"
            >
              <h3 className="font-serif text-xl text-[#0F1B2D]">Submit Payment Reference</h3>
              <div>
                <label htmlFor="pay-inv" className="block text-xs font-semibold mb-1">
                  Invoice *
                </label>
                <select
                  id="pay-inv"
                  required
                  value={payForm.invoiceId}
                  onChange={(e) => setPayForm((p) => ({ ...p, invoiceId: e.target.value }))}
                  className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                >
                  <option value="">Select invoice</option>
                  {invoices.map((inv) => (
                    <option key={inv.id} value={String(inv.id)}>
                      {inv.invoiceNumber} — {formatEtb(inv.amountEtb)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="pay-method" className="block text-xs font-semibold mb-1">
                    Method *
                  </label>
                  <select
                    id="pay-method"
                    value={payForm.method}
                    onChange={(e) => setPayForm((p) => ({ ...p, method: e.target.value }))}
                    className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                  >
                    <option value="Telebirr">Telebirr</option>
                    <option value="CBE Birr">CBE Birr</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="pay-amt" className="block text-xs font-semibold mb-1">
                    Amount (ETB) *
                  </label>
                  <input
                    id="pay-amt"
                    type="number"
                    min={1}
                    required
                    value={payForm.amountEtb}
                    onChange={(e) => setPayForm((p) => ({ ...p, amountEtb: e.target.value }))}
                    className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="pay-ref" className="block text-xs font-semibold mb-1">
                  Transaction Reference / Receipt Code *
                </label>
                <input
                  id="pay-ref"
                  required
                  value={payForm.transactionRef}
                  onChange={(e) => setPayForm((p) => ({ ...p, transactionRef: e.target.value }))}
                  placeholder="e.g. FT26348ABC12"
                  className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm font-mono"
                />
              </div>

              <div>
                <label
                  htmlFor="pay-receipt"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-dashed border-[#0B1F3A]/35 bg-[#F9F7F2] text-xs font-semibold text-[#0B1F3A] cursor-pointer"
                >
                  <ImagePlus className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {payForm.receiptDataUrl ? 'Receipt Attached' : 'Upload Receipt Screenshot'}
                  </span>
                  <input
                    id="pay-receipt"
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const r = new FileReader();
                      r.onload = () =>
                        setPayForm((p) => ({ ...p, receiptDataUrl: String(r.result || '') }));
                      r.readAsDataURL(f);
                    }}
                    className="sr-only"
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={invoices.length === 0}
                className="w-full py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold disabled:opacity-50"
              >
                Submit for Account Verification
              </button>
            </form>
          </div>
        </div>
      )}

      {/* PROFILE & SUPPORT */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <form
            onSubmit={handleSaveProfile}
            className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-6 space-y-4"
          >
            <h2 className="font-serif text-2xl text-[#0F1B2D]">Profile Preferences</h2>
            <div>
              <label htmlFor="prof-name" className="block text-xs font-semibold mb-1">
                Full Name
              </label>
              <input
                id="prof-name"
                value={profile.fullName}
                onChange={(e) => setProfile((p) => ({ ...p, fullName: e.target.value }))}
                className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              />
            </div>
            <div>
              <label htmlFor="prof-phone" className="block text-xs font-semibold mb-1">
                Ethiopian Phone (+251)
              </label>
              <input
                id="prof-phone"
                value={profile.phone}
                onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
                placeholder="+251 91 123 4567"
                className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              />
            </div>
            <div>
              <label htmlFor="prof-lang" className="block text-xs font-semibold mb-1">
                Preferred Language
              </label>
              <select
                id="prof-lang"
                value={profile.preferredLanguage}
                onChange={(e) =>
                  setProfile((p) => ({
                    ...p,
                    preferredLanguage: e.target.value === 'am' ? 'am' : 'en',
                  }))
                }
                className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              >
                <option value="en">English</option>
                <option value="am">አማርኛ (Amharic)</option>
              </select>
            </div>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold"
            >
              Save Profile
            </button>
          </form>

          <div className="rounded-2xl bg-[#0B1F3A] text-[#F9F7F2] p-6 space-y-4">
            <h2 className="font-serif text-2xl">Customer Support</h2>
            <p className="text-sm text-[#F9F7F2]/80 leading-relaxed">
              Need to update a scheduled visit, add urgent instructions, or ask about a quotation?
              Contact our Addis Ababa coordination desk directly.
            </p>
            <div className="space-y-2 text-sm">
              <p>Phone: {business.phoneDisplay}</p>
              <p>Email: {business.email}</p>
              <p>Hours: {business.workingHours}</p>
            </div>
            {whatsappSupportUrl && (
              <a
                href={whatsappSupportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F9F7F2] text-[#0B1F3A] text-xs font-semibold"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Support</span>
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
