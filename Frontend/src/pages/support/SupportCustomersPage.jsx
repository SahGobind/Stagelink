import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Search,
  User,
  Building2,
  Ticket,
  Shield,
  ArrowUpRight,
  RefreshCw,
} from 'lucide-react';
import { apiRequest } from '../../services/api';

const SupportCustomersPage = () => {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    // Fetch users list from backend API
    apiRequest('/api/users/')
      .then(async (res) => {
        if (res.ok) {
          const data = await res.json();
          setCustomers(Array.isArray(data) ? data : data.results || []);
        }
      })
      .catch((err) => console.log('Error fetching customers:', err))
      .finally(() => setLoading(false));
  }, []);

  const filteredCustomers = customers.filter((c) => {
    const name = c.fullName || c.full_name || '';
    const email = c.email || '';
    const q = search.toLowerCase();
    return name.toLowerCase().includes(q) || email.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Customer Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 font-medium">
            Read-only customer context strictly obeying Principle of Least Privilege.
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-3xl border border-[#F7E7EC] shadow-sm max-w-md">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by customer name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200/80 rounded-2xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-[#E91E63]"
          />
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-3xl border border-[#F7E7EC] shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-16 text-center text-slate-400 text-xs">
            <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-2 text-[#E91E63]" />
            Loading customer records...
          </div>
        ) : filteredCustomers.length === 0 ? (
          <div className="p-16 text-center">
            <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <h4 className="text-sm font-bold text-slate-900">No customers found</h4>
            <p className="text-xs text-slate-400 mt-1">Try modifying your search query.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#F7E7EC] bg-[#FFF8FA] text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  <th className="py-3.5 px-6">Customer</th>
                  <th className="py-3.5 px-6">Account Type</th>
                  <th className="py-3.5 px-6">Location</th>
                  <th className="py-3.5 px-6">Status</th>
                  <th className="py-3.5 px-6 text-right">View Inquiries</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FAF0F3] text-xs text-slate-600">
                {filteredCustomers.slice(0, 15).map((c) => {
                  const isRecruiter = c.role === 'recruiter' || c.role === 'production';
                  return (
                    <tr key={c.id || c.email} className="hover:bg-slate-50/80 transition">
                      <td className="py-4 px-6 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-[#FFF0F4] text-[#E91E63] font-bold flex items-center justify-center text-xs">
                            {(c.fullName || c.full_name || 'U')[0]}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900">
                              {c.fullName || c.full_name || 'Member'}
                            </div>
                            <div className="text-[11px] text-slate-400">{c.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                            isRecruiter
                              ? 'bg-purple-50 text-purple-700'
                              : 'bg-pink-50 text-[#E91E63]'
                          }`}
                        >
                          {isRecruiter ? 'Production Company' : 'Talent Candidate'}
                        </span>
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap text-slate-500">
                        {c.location || 'India'}
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 text-emerald-600 font-semibold text-xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span>Active</span>
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right whitespace-nowrap">
                        <button
                          onClick={() =>
                            navigate(`/support/dashboard?search=${encodeURIComponent(c.email)}`)
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#FFF0F4] text-[#E91E63] hover:bg-[#FFE3EC] transition"
                        >
                          <span>Open Tickets</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default SupportCustomersPage;

