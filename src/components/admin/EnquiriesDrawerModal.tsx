import { useEffect, useState, useCallback } from 'react';
import { X, RefreshCw, Inbox } from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';

interface EnquiryRecord {
  id: string;
  referenceCode: string;
  type: 'quote' | 'contact';
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  sector: string;
  productCategory: string;
  productName: string;
  quantity: string;
  message: string;
  status: 'new' | 'in_review' | 'quoted' | 'closed';
  createdAt: string;
}

export function EnquiriesDrawerModal({ onClose }: { onClose: () => void }) {
  const { adminFetch, notify } = useAdminAuth();
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminFetch('/api/admin/enquiries');
      if (res.ok) {
        const data = await res.json();
        setEnquiries(Array.isArray(data.enquiries) ? data.enquiries : []);
      }
    } finally {
      setLoading(false);
    }
  }, [adminFetch]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleStatusUpdate = async (id: string, status: EnquiryRecord['status']) => {
    const res = await adminFetch(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setEnquiries((list) => list.map((item) => (item.id === id ? { ...item, status } : item)));
      notify('ok', `Updated enquiry status to "${status.replace('_', ' ')}".`);
    } else {
      notify('err', 'Could not update enquiry status.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiries-modal-title"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[#092D62]">
            <Inbox className="w-5 h-5 text-[#164E91]" aria-hidden="true" />
            <h2 id="enquiries-modal-title" className="text-lg font-bold">
              Customer Enquiries ({enquiries.length})
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void load()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-200 text-xs font-semibold text-[#164E91] hover:bg-slate-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
              Refresh
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close customer enquiries"
              className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100 hover:text-[#092D62]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {enquiries.length === 0 ? (
            <div className="p-12 text-center text-sm text-[#526074]">
              No customer enquiries recorded yet. Quote and contact submissions will appear here immediately.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F4F6F9] border-b border-slate-200 text-xs text-[#526074]">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Ref & Date</th>
                    <th className="py-3 px-4 font-semibold">Contact & Organisation</th>
                    <th className="py-3 px-4 font-semibold">Sector & Requirement</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {enquiries.map((enq) => (
                    <tr key={enq.id} className="align-top">
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="font-mono text-xs font-semibold text-[#092D62] tabular-nums">
                          {enq.referenceCode}
                        </div>
                        <div className="text-xs text-[#526074] mt-0.5 tabular-nums">
                          {new Date(enq.createdAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-semibold text-[#092D62]">{enq.fullName}</div>
                        <div className="text-xs text-[#526074]">{enq.organization}</div>
                        <div className="text-xs text-[#164E91] mt-1 tabular-nums">
                          {enq.phone} · {enq.email}
                        </div>
                      </td>
                      <td className="py-4 px-4 max-w-md">
                        <div className="text-xs font-semibold text-[#202938]">
                          {enq.sector}
                          {enq.productCategory ? ` / ${enq.productCategory}` : ''}
                        </div>
                        {enq.productName && (
                          <div className="text-xs text-[#168B58] font-medium mt-0.5">
                            Product: {enq.productName} {enq.quantity ? `(${enq.quantity})` : ''}
                          </div>
                        )}
                        <p className="text-xs text-[#526074] mt-1.5 leading-relaxed">{enq.message}</p>
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <label htmlFor={`enq-status-${enq.id}`} className="sr-only">
                          Status for {enq.referenceCode}
                        </label>
                        <select
                          id={`enq-status-${enq.id}`}
                          value={enq.status}
                          onChange={(e) => void handleStatusUpdate(enq.id, e.target.value as EnquiryRecord['status'])}
                          className="rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#092D62]"
                        >
                          <option value="new">New</option>
                          <option value="in_review">In Review</option>
                          <option value="quoted">Quoted</option>
                          <option value="closed">Closed</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
