import { useCallback, useEffect, useState } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { authFetch } from '../lib/firebase.ts';
import type { SiteBusinessConfig } from '../data/defaultSiteConfig.ts';
import { SERVICE_CATEGORIES } from '../data/servicesCatalog.ts';
import {
  formatEtb,
  type MembershipPlanConfig,
  type ProjectShowcaseItem,
} from '../utils/boldfixLogic.ts';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider.tsx';

async function compressAdminImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 1000;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result || ''));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = () => reject(new Error('Invalid image file'));
      img.src = String(reader.result || '');
    };
    reader.onerror = () => reject(new Error('Unable to read file'));
    reader.readAsDataURL(file);
  });
}

interface AdminEnquiry {
  id: number;
  referenceCode: string;
  userId: number | null;
  customerName: string;
  phone: string;
  neighborhood: string;
  city: string;
  serviceType: string;
  status: string;
  assignedProfessionalName: string;
  description: string;
  createdAt: string;
}

interface AdminPayment {
  id: number;
  invoiceId: number;
  method: string;
  amountEtb: number;
  transactionRef: string;
  verificationStatus: string;
  submittedAt: string;
}

interface AdminCustomer {
  id: number;
  email: string;
  fullName: string;
  phone: string;
  role: string;
}

export function AdminPage() {
  const { authReady, authUser, isAdmin, navigate, siteData, refreshSiteData } = useApp();
  const [tab, setTab] = useState<
    'operations' | 'pricing' | 'business' | 'team' | 'reviews' | 'projects'
  >('operations');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const [enquiries, setEnquiries] = useState<AdminEnquiry[]>([]);
  const [payments, setPayments] = useState<AdminPayment[]>([]);
  const [customers, setCustomers] = useState<AdminCustomer[]>([]);

  const [businessForm, setBusinessForm] = useState<SiteBusinessConfig>(siteData.business);
  const [plansForm, setPlansForm] = useState<MembershipPlanConfig[]>(siteData.membershipPlans);
  const [projectsForm, setProjectsForm] = useState<ProjectShowcaseItem[]>(
    siteData.projectShowcases || [],
  );

  const [newPro, setNewPro] = useState({
    name: '',
    roleTitle: 'Senior Home Technician',
    specialization: 'Plumbing & General Repairs',
    experienceLabel: '',
    skillsText: '',
    bio: '',
    photoUrl: '/src/assets/images/boldfix_solar_electrical_enhanced_1797455525828.jpg',
  });

  const [newReview, setNewReview] = useState({
    customerName: '',
    neighborhood: 'Bole',
    city: 'Addis Ababa',
    rating: 5,
    sourceLabel: 'Google Review',
    serviceCategory: 'General Home Maintenance',
    photoUrl: '',
    content: '',
  });

  const [newProject, setNewProject] = useState<Omit<ProjectShowcaseItem, 'id'>>({
    titleEn: '',
    titleAm: '',
    neighborhood: 'Lamberet',
    city: 'Addis Ababa',
    serviceCategory: 'Plumbing',
    summaryEn: '',
    summaryAm: '',
    beforeImageUrl: '',
    afterImageUrl: '',
    completionDate: '',
  });

  const [quoteForm, setQuoteForm] = useState({
    userId: '',
    title: '',
    scopeSummary: '',
    itemLabel: 'Labor & site preparation',
    itemAmountEtb: '',
  });

  const loadAdmin = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await authFetch('/api/admin/overview');
      const json = (await res.json()) as {
        enquiries?: AdminEnquiry[];
        payments?: AdminPayment[];
        customers?: AdminCustomer[];
        error?: string;
      };
      if (!res.ok) {
        setError(json.error || 'Unable to access Admin Console.');
        return;
      }
      setEnquiries(json.enquiries || []);
      setPayments(json.payments || []);
      setCustomers(json.customers || []);
    } catch {
      setError('Unable to reach server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setBusinessForm(siteData.business);
    setPlansForm(siteData.membershipPlans);
    setProjectsForm(siteData.projectShowcases || []);
  }, [siteData]);

  useEffect(() => {
    if (authReady && !authUser && !isAdmin) {
      navigate('/login');
      return;
    }
    if ((authReady && authUser && isAdmin) || isAdmin) {
      void loadAdmin();
    } else if (authReady && authUser && !isAdmin) {
      setLoading(false);
    }
  }, [authReady, authUser, isAdmin, navigate, loadAdmin]);

  if (!authReady || loading) {
    return (
      <div className="max-w-[1200px] mx-auto px-5 py-14">
        <div className="h-10 w-64 bg-[#EAE3D5] rounded-xl animate-pulse" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-[680px] mx-auto px-5 py-16 text-center space-y-4">
        <h1 className="font-serif text-3xl text-[#0F1B2D]">Administrator Access Required</h1>
        <p className="text-sm text-[#0F1B2D]/75">
          Sign in with the configured Boldfix administrator Google account to manage ETB pricing,
          verified technicians, reviews, and customer enquiries.
        </p>
        <button
          type="button"
          onClick={() => navigate('/portal')}
          className="px-5 py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold"
        >
          Return to Customer Portal
        </button>
      </div>
    );
  }

  const saveConfig = async (
    key: 'business' | 'membership_plans' | 'project_showcases',
    value: unknown,
  ) => {
    setError('');
    setNotice('');
    const res = await authFetch(`/api/admin/config/${key}`, {
      method: 'PUT',
      body: JSON.stringify({ value }),
    });
    if (!res.ok) {
      setError('Failed saving configuration.');
      return;
    }
    await refreshSiteData();
    setNotice('Configuration saved and published live across Boldfix.');
  };

  const handleAddPro = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');
    const res = await authFetch('/api/admin/professionals', {
      method: 'POST',
      body: JSON.stringify({
        ...newPro,
        skills: newPro.skillsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        status: 'Verified Active',
        isPublished: true,
      }),
    });
    if (!res.ok) {
      setError('Failed adding technician.');
      return;
    }
    setNewPro({
      name: '',
      roleTitle: 'Senior Home Technician',
      specialization: 'Plumbing & General Repairs',
      experienceLabel: '',
      skillsText: '',
      bio: '',
      photoUrl: '/src/assets/images/boldfix_solar_electrical_enhanced_1797455525828.jpg',
    });
    await refreshSiteData();
    setNotice('Verified technician profile published.');
  };

  const handleDeletePro = async (id: number) => {
    await authFetch(`/api/admin/professionals/${id}`, { method: 'DELETE' });
    await refreshSiteData();
  };

  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');
    const categoryWithSource = newReview.sourceLabel
      ? `${newReview.sourceLabel} · ${newReview.serviceCategory}`
      : newReview.serviceCategory;
    const res = await authFetch('/api/admin/reviews', {
      method: 'POST',
      body: JSON.stringify({
        customerName: newReview.customerName,
        neighborhood: newReview.neighborhood,
        city: newReview.city,
        rating: newReview.rating,
        serviceCategory: categoryWithSource,
        photoUrl: newReview.photoUrl,
        content: newReview.content,
        isVerified: true,
        published: true,
      }),
    });
    if (!res.ok) {
      setError('Failed adding review.');
      return;
    }
    setNewReview({
      customerName: '',
      neighborhood: 'Bole',
      city: 'Addis Ababa',
      rating: 5,
      sourceLabel: 'Google Review',
      serviceCategory: 'General Home Maintenance',
      photoUrl: '',
      content: '',
    });
    await refreshSiteData();
    setNotice('Verified customer review published.');
  };

  const handleDeleteReview = async (id: number) => {
    await authFetch(`/api/admin/reviews/${id}`, { method: 'DELETE' });
    await refreshSiteData();
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.beforeImageUrl || !newProject.afterImageUrl) {
      setError('Please upload or provide both Before and After photo URLs.');
      return;
    }
    const nextList: ProjectShowcaseItem[] = [
      {
        id: `proj-${Date.now()}`,
        ...newProject,
      },
      ...projectsForm,
    ];
    await saveConfig('project_showcases', nextList);
    setNewProject({
      titleEn: '',
      titleAm: '',
      neighborhood: 'Lamberet',
      city: 'Addis Ababa',
      serviceCategory: 'Plumbing',
      summaryEn: '',
      summaryAm: '',
      beforeImageUrl: '',
      afterImageUrl: '',
      completionDate: '',
    });
  };

  const handleDeleteProject = async (id: string) => {
    const nextList = projectsForm.filter((p) => p.id !== id);
    await saveConfig('project_showcases', nextList);
  };

  const handleEnquiryUpdate = async (id: number, status: string, assignedProfessionalName: string) => {
    await authFetch(`/api/admin/enquiries/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ status, assignedProfessionalName }),
    });
    await loadAdmin();
    setNotice('Enquiry updated.');
  };

  const handleVerifyPayment = async (id: number, decision: 'Verified' | 'Rejected') => {
    await authFetch(`/api/admin/payments/${id}/verify`, {
      method: 'POST',
      body: JSON.stringify({ decision, adminNote: `${decision} by administrator` }),
    });
    await loadAdmin();
    setNotice(`Payment marked ${decision}.`);
  };

  const handleCreateQuotation = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');
    const res = await authFetch('/api/admin/quotations', {
      method: 'POST',
      body: JSON.stringify({
        userId: Number(quoteForm.userId),
        title: quoteForm.title,
        scopeSummary: quoteForm.scopeSummary,
        lineItems: [{ label: quoteForm.itemLabel, amountEtb: Number(quoteForm.itemAmountEtb) }],
      }),
    });
    if (!res.ok) {
      setError('Failed issuing ETB quotation.');
      return;
    }
    setQuoteForm({
      userId: '',
      title: '',
      scopeSummary: '',
      itemLabel: 'Labor & site preparation',
      itemAmountEtb: '',
    });
    setNotice('ETB quotation sent to customer portal.');
  };

  return (
    <div className="max-w-[1260px] mx-auto px-5 sm:px-8 py-10 lg:py-14 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0F1B2D]/12 pb-5">
        <div>
          <p className="text-xs font-semibold text-[#B45309]">Boldfix Operations &amp; Config</p>
          <h1 className="font-serif text-3xl text-[#0F1B2D]">Administration Console</h1>
        </div>
        <button
          type="button"
          onClick={() => navigate('/portal')}
          className="px-4 py-2 rounded-full border border-[#0F1B2D]/20 bg-white text-xs font-semibold"
        >
          Back to Customer Portal
        </button>
      </div>

      {error && (
        <div role="alert" className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-800">
          {error}
        </div>
      )}
      {notice && (
        <div role="status" className="rounded-xl bg-[#0B1F3A]/10 border border-[#0B1F3A]/20 p-4 text-sm text-[#0B1F3A] font-medium">
          {notice}
        </div>
      )}

      <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#EFEAE0] w-fit">
        {[
          { id: 'operations', label: 'Enquiries, Quotes & Payments' },
          { id: 'pricing', label: 'Home Care ETB Pricing' },
          { id: 'business', label: 'Business & Payment Details' },
          { id: 'team', label: `Professionals (${siteData.professionals.length})` },
          { id: 'reviews', label: `Google & Verified Reviews (${siteData.reviews.length})` },
          { id: 'projects', label: `Before & After Projects (${projectsForm.length})` },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id as typeof tab)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap ${
              tab === item.id ? 'bg-white text-[#0B1F3A] shadow-sm' : 'text-[#0F1B2D]/70'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'operations' && (
        <div className="space-y-8">
          <div className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-6 space-y-4">
            <h2 className="font-serif text-2xl text-[#0F1B2D]">Incoming Booking Enquiries</h2>
            {enquiries.length === 0 ? (
              <p className="text-sm text-[#0F1B2D]/65">No enquiries submitted yet.</p>
            ) : (
              <div className="space-y-3">
                {enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="rounded-xl border border-[#0F1B2D]/10 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm"
                  >
                    <div className="space-y-1">
                      <p className="font-mono text-xs text-[#B45309]">{enq.referenceCode}</p>
                      <p className="font-semibold">
                        {enq.customerName} · {enq.phone}
                      </p>
                      <p className="text-xs text-[#0F1B2D]/70">
                        {enq.neighborhood}, {enq.city} · {enq.serviceType} · {enq.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <select
                        aria-label={`Status for ${enq.referenceCode}`}
                        value={enq.status}
                        onChange={(e) =>
                          handleEnquiryUpdate(enq.id, e.target.value, enq.assignedProfessionalName)
                        }
                        className="h-9 px-2.5 rounded-lg border border-[#0F1B2D]/15 bg-[#F9F7F2] text-xs"
                      >
                        {['Received', 'Reviewing', 'Quoted', 'Scheduled', 'Completed'].map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form
              onSubmit={handleCreateQuotation}
              className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-6 space-y-3.5"
            >
              <h2 className="font-serif text-2xl text-[#0F1B2D]">Issue ETB Quotation</h2>
              <select
                required
                value={quoteForm.userId}
                onChange={(e) => setQuoteForm((q) => ({ ...q, userId: e.target.value }))}
                className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              >
                <option value="">Select Registered Customer</option>
                {customers.map((c) => (
                  <option key={c.id} value={String(c.id)}>
                    {c.fullName || c.email} ({c.email})
                  </option>
                ))}
              </select>
              <input
                required
                placeholder="Quotation Title"
                value={quoteForm.title}
                onChange={(e) => setQuoteForm((q) => ({ ...q, title: e.target.value }))}
                className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              />
              <textarea
                rows={2}
                placeholder="Scope summary"
                value={quoteForm.scopeSummary}
                onChange={(e) => setQuoteForm((q) => ({ ...q, scopeSummary: e.target.value }))}
                className="w-full p-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Line item description"
                  value={quoteForm.itemLabel}
                  onChange={(e) => setQuoteForm((q) => ({ ...q, itemLabel: e.target.value }))}
                  className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                />
                <input
                  required
                  type="number"
                  min={1}
                  placeholder="Amount (ETB)"
                  value={quoteForm.itemAmountEtb}
                  onChange={(e) => setQuoteForm((q) => ({ ...q, itemAmountEtb: e.target.value }))}
                  className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold"
              >
                Send Quotation to Portal
              </button>
            </form>

            <div className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-6 space-y-4">
              <h2 className="font-serif text-2xl text-[#0F1B2D]">Payment Proof Verification</h2>
              {payments.length === 0 ? (
                <p className="text-sm text-[#0F1B2D]/65">No payment proofs pending.</p>
              ) : (
                payments.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-xl border border-[#0F1B2D]/10 p-4 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <p className="font-semibold">
                        {p.method} · {formatEtb(p.amountEtb)}
                      </p>
                      <p className="font-mono text-[#0F1B2D]/70">
                        Ref: {p.transactionRef} · {p.verificationStatus}
                      </p>
                    </div>
                    {p.verificationStatus === 'Pending Verification' && (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleVerifyPayment(p.id, 'Verified')}
                          className="px-3 py-1.5 rounded-lg bg-[#0B1F3A] text-white font-semibold"
                        >
                          Verify
                        </button>
                        <button
                          type="button"
                          onClick={() => handleVerifyPayment(p.id, 'Rejected')}
                          className="px-3 py-1.5 rounded-lg border border-red-300 text-red-700 font-semibold"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {tab === 'pricing' && (
        <div className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-6 space-y-6">
          <h2 className="font-serif text-2xl text-[#0F1B2D]">Configurable Home Care Plans (ETB)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {plansForm.map((plan, idx) => (
              <div
                key={plan.id}
                className="rounded-xl border border-[#0F1B2D]/12 p-4 space-y-3 bg-[#F9F7F2]"
              >
                <input
                  value={plan.name}
                  onChange={(e) => {
                    const next = [...plansForm];
                    next[idx] = { ...plan, name: e.target.value };
                    setPlansForm(next);
                  }}
                  className="w-full h-9 px-3 rounded-lg border border-[#0F1B2D]/15 bg-white text-sm font-semibold"
                />
                <div>
                  <label className="block text-[11px] font-semibold mb-1">
                    Price in ETB (0 = Custom quote)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={plan.priceEtb ?? 0}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      const next = [...plansForm];
                      next[idx] = { ...plan, priceEtb: val > 0 ? val : null };
                      setPlansForm(next);
                    }}
                    className="w-full h-9 px-3 rounded-lg border border-[#0F1B2D]/15 bg-white text-sm font-mono"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold mb-1">Visits / Year</label>
                    <input
                      type="number"
                      min={1}
                      value={plan.visitsPerYear ?? 4}
                      onChange={(e) => {
                        const next = [...plansForm];
                        next[idx] = { ...plan, visitsPerYear: Number(e.target.value) };
                        setPlansForm(next);
                      }}
                      className="w-full h-9 px-3 rounded-lg border border-[#0F1B2D]/15 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold mb-1">Hrs / Visit</label>
                    <input
                      type="number"
                      min={1}
                      value={plan.visitDurationHours ?? 2}
                      onChange={(e) => {
                        const next = [...plansForm];
                        next[idx] = { ...plan, visitDurationHours: Number(e.target.value) };
                        setPlansForm(next);
                      }}
                      className="w-full h-9 px-3 rounded-lg border border-[#0F1B2D]/15 bg-white text-sm"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => saveConfig('membership_plans', plansForm)}
            className="px-6 py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold"
          >
            Save Pricing Configuration
          </button>
        </div>
      )}

      {tab === 'business' && (
        <div className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-6 space-y-5">
          <h2 className="font-serif text-2xl text-[#0F1B2D]">
            Contact, WhatsApp, Google Business Profile &amp; Ethiopian Payment Accounts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <label className="block text-xs font-semibold mb-1">Display Phone (+251)</label>
              <input
                value={businessForm.phoneDisplay}
                onChange={(e) => setBusinessForm((b) => ({ ...b, phoneDisplay: e.target.value }))}
                className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">WhatsApp Number (digits)</label>
              <input
                value={businessForm.whatsappNumber}
                onChange={(e) => setBusinessForm((b) => ({ ...b, whatsappNumber: e.target.value }))}
                className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Office Address</label>
              <input
                value={businessForm.officeAddress}
                onChange={(e) => setBusinessForm((b) => ({ ...b, officeAddress: e.target.value }))}
                className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Google Business Profile URL</label>
              <input
                value={businessForm.googleBusinessProfileUrl}
                onChange={(e) =>
                  setBusinessForm((b) => ({ ...b, googleBusinessProfileUrl: e.target.value }))
                }
                placeholder="https://g.page/..."
                className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Telebirr Account / Merchant</label>
              <input
                value={businessForm.paymentInstructions.telebirrAccount}
                onChange={(e) =>
                  setBusinessForm((b) => ({
                    ...b,
                    paymentInstructions: {
                      ...b.paymentInstructions,
                      telebirrAccount: e.target.value,
                    },
                  }))
                }
                className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">CBE Birr Account</label>
              <input
                value={businessForm.paymentInstructions.cbeBirrAccount}
                onChange={(e) =>
                  setBusinessForm((b) => ({
                    ...b,
                    paymentInstructions: {
                      ...b.paymentInstructions,
                      cbeBirrAccount: e.target.value,
                    },
                  }))
                }
                className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2]"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold mb-1">Bank Transfer Account Details</label>
              <input
                value={businessForm.paymentInstructions.bankAccountDetails}
                onChange={(e) =>
                  setBusinessForm((b) => ({
                    ...b,
                    paymentInstructions: {
                      ...b.paymentInstructions,
                      bankAccountDetails: e.target.value,
                    },
                  }))
                }
                className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2]"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => saveConfig('business', businessForm)}
            className="px-6 py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold"
          >
            Save Business Configuration
          </button>

          <div className="pt-6 border-t border-[#0F1B2D]/12 space-y-4">
            <div>
              <p className="text-xs font-semibold text-[#B45309]">WordPress Launch Package</p>
              <h3 className="font-serif text-xl text-[#0F1B2D]">
                WordPress Plugin, Full-Width Template &amp; Shortcodes
              </h3>
              <p className="text-xs text-[#0F1B2D]/75 mt-1">
                Upload the packaged <code className="font-mono">wordpress-plugin/boldfix-handyman/</code>{' '}
                folder to <code className="font-mono">wp-content/plugins/</code> after running{' '}
                <code className="font-mono">npm run build:wp</code>.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-[#F9F7F2] border border-[#0F1B2D]/10 p-4 space-y-1.5">
                <p className="font-semibold text-[#0F1B2D]">Page Shortcodes</p>
                <p className="font-mono text-[#0B1F3A]">[boldfix_handyman]</p>
                <p className="font-mono text-[#0B1F3A]">[boldfix_handyman route="/services"]</p>
                <p className="font-mono text-[#0B1F3A]">[boldfix_handyman route="/pricing"]</p>
                <p className="font-mono text-[#0B1F3A]">[boldfix_handyman route="/book"]</p>
              </div>
              <div className="rounded-xl bg-[#F9F7F2] border border-[#0F1B2D]/10 p-4 space-y-1.5">
                <p className="font-semibold text-[#0F1B2D]">Full-Site WordPress Setup</p>
                <p className="text-[#0F1B2D]/75">
                  Page Template: <strong>Boldfix Full-Width App Page</strong>
                </p>
                <p className="text-[#0F1B2D]/75">
                  REST Namespace: <code className="font-mono">/wp-json/boldfix/v1/</code>
                </p>
                <p className="text-[#0F1B2D]/75">
                  Database Tables: <code className="font-mono">wp_boldfix_enquiries</code>,{' '}
                  <code className="font-mono">wp_boldfix_contacts</code>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'team' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={handleAddPro}
            className="lg:col-span-5 rounded-2xl bg-white border border-[#0F1B2D]/12 p-6 space-y-3.5"
          >
            <h2 className="font-serif text-2xl text-[#0F1B2D]">Publish Verified Professional</h2>
            <input
              required
              placeholder="Full Name"
              value={newPro.name}
              onChange={(e) => setNewPro((p) => ({ ...p, name: e.target.value }))}
              className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
            />
            <input
              required
              placeholder="Specialization (e.g. Carpentry & Doors)"
              value={newPro.specialization}
              onChange={(e) => setNewPro((p) => ({ ...p, specialization: e.target.value }))}
              className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
            />
            <input
              placeholder="Verified Experience (e.g. 8+ years)"
              value={newPro.experienceLabel}
              onChange={(e) => setNewPro((p) => ({ ...p, experienceLabel: e.target.value }))}
              className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
            />
            <input
              placeholder="Skills (comma-separated)"
              value={newPro.skillsText}
              onChange={(e) => setNewPro((p) => ({ ...p, skillsText: e.target.value }))}
              className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
            />
            <textarea
              required
              rows={3}
              placeholder="Short biography"
              value={newPro.bio}
              onChange={(e) => setNewPro((p) => ({ ...p, bio: e.target.value }))}
              className="w-full p-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold"
            >
              Publish Profile
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-serif text-2xl text-[#0F1B2D]">Published Staff</h2>
            {siteData.professionals.map((pro) => (
              <div
                key={pro.id}
                className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-semibold text-[#0F1B2D]">{pro.name}</p>
                  <p className="text-xs text-[#0F1B2D]/70">
                    {pro.specialization} · {pro.experienceLabel}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${pro.name}`}
                  onClick={() => handleDeletePro(pro.id)}
                  className="p-2 text-red-700 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'reviews' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={handleAddReview}
            className="lg:col-span-5 rounded-2xl bg-white border border-[#0F1B2D]/12 p-6 space-y-3.5"
          >
            <h2 className="font-serif text-2xl text-[#0F1B2D]">
              Publish Google or Verified Review
            </h2>
            <p className="text-xs text-[#0F1B2D]/70">
              Copy verified customer quotes directly from your Boldfix Google Business Profile or
              completed service logs.
            </p>
            <input
              required
              placeholder="Reviewer Name (as shown on Google or authorized)"
              value={newReview.customerName}
              onChange={(e) => setNewReview((r) => ({ ...r, customerName: e.target.value }))}
              className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={newReview.sourceLabel}
                onChange={(e) => setNewReview((r) => ({ ...r, sourceLabel: e.target.value }))}
                className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              >
                <option value="Google Review">Google Review</option>
                <option value="Verified Visit">Verified Visit</option>
              </select>
              <select
                value={newReview.serviceCategory}
                onChange={(e) => setNewReview((r) => ({ ...r, serviceCategory: e.target.value }))}
                className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              >
                <option value="General Home Maintenance">General Home Maintenance</option>
                {SERVICE_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.title}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                placeholder="Neighborhood (e.g. Lamberet, Bole)"
                value={newReview.neighborhood}
                onChange={(e) => setNewReview((r) => ({ ...r, neighborhood: e.target.value }))}
                className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              />
              <input
                type="number"
                min={1}
                max={5}
                value={newReview.rating}
                onChange={(e) => setNewReview((r) => ({ ...r, rating: Number(e.target.value) }))}
                className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              />
            </div>
            <textarea
              required
              rows={3}
              placeholder="Exact quote from Google Business Profile or verified visit"
              value={newReview.content}
              onChange={(e) => setNewReview((r) => ({ ...r, content: e.target.value }))}
              className="w-full p-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold"
            >
              Publish Review
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-serif text-2xl text-[#0F1B2D]">Published Reviews</h2>
            {siteData.reviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-5 flex items-start justify-between gap-4"
              >
                <div>
                  <p className="font-semibold text-sm text-[#0F1B2D]">
                    {rev.customerName} · {rev.neighborhood} ({rev.rating}★)
                  </p>
                  <p className="text-[11px] text-[#B45309] font-medium">{rev.serviceCategory}</p>
                  <p className="text-xs text-[#0F1B2D]/75 mt-1">{rev.content}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Delete review by ${rev.customerName}`}
                  onClick={() => handleDeleteReview(rev.id)}
                  className="p-2 text-red-700 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'projects' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={handleAddProject}
            className="lg:col-span-5 rounded-2xl bg-white border border-[#0F1B2D]/12 p-6 space-y-3.5"
          >
            <h2 className="font-serif text-2xl text-[#0F1B2D]">
              Add Addis Ababa Before &amp; After Project
            </h2>
            <input
              required
              placeholder="Project Title (English, e.g. Kitchen Mixer & Seal Upgrade)"
              value={newProject.titleEn}
              onChange={(e) => setNewProject((p) => ({ ...p, titleEn: e.target.value }))}
              className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
            />
            <input
              placeholder="Project Title (Amharic, optional — የፕሮጀክት ርዕስ)"
              value={newProject.titleAm}
              onChange={(e) => setNewProject((p) => ({ ...p, titleAm: e.target.value }))}
              className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                placeholder="Neighborhood (e.g. Bole, CMC)"
                value={newProject.neighborhood}
                onChange={(e) => setNewProject((p) => ({ ...p, neighborhood: e.target.value }))}
                className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              />
              <select
                value={newProject.serviceCategory}
                onChange={(e) => setNewProject((p) => ({ ...p, serviceCategory: e.target.value }))}
                className="w-full h-10 px-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
              >
                {SERVICE_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.title}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              required
              rows={2}
              placeholder="Summary of work completed (English)"
              value={newProject.summaryEn}
              onChange={(e) => setNewProject((p) => ({ ...p, summaryEn: e.target.value }))}
              className="w-full p-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
            />
            <textarea
              rows={2}
              placeholder="Summary of work completed (Amharic, optional)"
              value={newProject.summaryAm}
              onChange={(e) => setNewProject((p) => ({ ...p, summaryAm: e.target.value }))}
              className="w-full p-3 rounded-xl border border-[#0F1B2D]/15 bg-[#F9F7F2] text-sm"
            />

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#0F1B2D]">Before Photo *</label>
                <label className="flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl border border-dashed border-[#0B1F3A]/35 bg-[#F9F7F2] text-xs font-semibold cursor-pointer hover:bg-[#EFEAE0]">
                  <ImagePlus className="w-4 h-4" />
                  <span>{newProject.beforeImageUrl ? 'Replace Before' : 'Upload Before'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const dataUrl = await compressAdminImage(file);
                      setNewProject((p) => ({ ...p, beforeImageUrl: dataUrl }));
                    }}
                  />
                </label>
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#0F1B2D]">After Photo *</label>
                <label className="flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl border border-dashed border-[#0B1F3A]/35 bg-[#F9F7F2] text-xs font-semibold cursor-pointer hover:bg-[#EFEAE0]">
                  <ImagePlus className="w-4 h-4" />
                  <span>{newProject.afterImageUrl ? 'Replace After' : 'Upload After'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const dataUrl = await compressAdminImage(file);
                      setNewProject((p) => ({ ...p, afterImageUrl: dataUrl }));
                    }}
                  />
                </label>
              </div>
            </div>

            {newProject.beforeImageUrl && newProject.afterImageUrl && (
              <div className="pt-2 space-y-1.5">
                <p className="text-[11px] font-semibold text-[#B45309]">Live Slider Preview</p>
                <BeforeAfterSlider
                  beforeUrl={newProject.beforeImageUrl}
                  afterUrl={newProject.afterImageUrl}
                  title={newProject.titleEn || 'Preview'}
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold"
            >
              Publish Before &amp; After Project
            </button>
          </form>

          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-serif text-2xl text-[#0F1B2D]">Published Project Comparisons</h2>
            {projectsForm.length === 0 ? (
              <p className="text-sm text-[#0F1B2D]/65">
                No before-and-after project pairs published yet. Upload authentic job photos on the
                left to launch the interactive comparison slider on the homepage and Reviews page.
              </p>
            ) : (
              projectsForm.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-2xl bg-white border border-[#0F1B2D]/12 p-5 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[#B45309]">
                      {proj.neighborhood}, {proj.city} · {proj.serviceCategory}
                    </p>
                    <p className="font-semibold text-sm text-[#0F1B2D]">{proj.titleEn}</p>
                    <p className="text-xs text-[#0F1B2D]/75">{proj.summaryEn}</p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Delete project ${proj.titleEn}`}
                    onClick={() => handleDeleteProject(proj.id)}
                    className="p-2 text-red-700 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
