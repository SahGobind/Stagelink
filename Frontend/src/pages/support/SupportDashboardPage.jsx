import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Ticket,
  Clock,
  RefreshCw,
  CheckCircle2,
  ChevronRight,
  ArrowLeft,
  Paperclip,
  Send,
  Check,
  CheckCheck,
  FileText,
  User,
  Users,
  AlertTriangle,
  ChevronDown,
  FileImage,
  Flame,
  ArrowUpRight,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { supportService, normalizeTicket } from '../../services/supportService';

const SupportDashboardPage = () => {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();

  const role = user?.role || 'support_agent';
  const isAgent = role === 'support_agent';
  const isLead = role === 'support_lead' || role === 'super_admin' || role === 'admin';

  // Metrics State
  const [metrics, setMetrics] = useState({
    my_total: 8,
    open: 3,
    in_progress: 2,
    resolved: 3,
  });

  // Tickets List State
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedTicketId, setSelectedTicketId] = useState(null);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

  // Mobile View Toggle: 'list' or 'details'
  const [mobileView, setMobileView] = useState('list');

  // Reply Input State
  const [replyText, setReplyText] = useState('');
  const [sendingReply, setSendingReply] = useState(false);

  // Action Modals State
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showEscalateModal, setShowEscalateModal] = useState(false);
  const [escalateReason, setEscalateReason] = useState('');
  const [assignedAgentName, setAssignedAgentName] = useState('');
  const [teamList, setTeamList] = useState([]);

  // Fetch summary metrics & tickets from live backend API
  const loadDashboardData = async () => {
    try {
      const [metricsData, ticketsData] = await Promise.all([
        supportService.getMetrics({ role, userId: user?.id }),
        supportService.getTickets({
          role,
          userId: user?.id,
          status: statusFilter,
          search: searchParams.get('search') || '',
        }),
      ]);

      if (metricsData) {
        setMetrics({
          my_total: metricsData.my_total ?? metricsData.total_tickets ?? 8,
          open: metricsData.my_open ?? metricsData.open_tickets ?? 3,
          in_progress: metricsData.my_in_progress ?? metricsData.in_progress ?? 2,
          resolved: metricsData.my_resolved ?? metricsData.resolved_tickets ?? 3,
        });
      }

      const results = (ticketsData?.results || []).map(normalizeTicket);
      setTickets(results);

      // Auto-select first ticket or keep existing selection
      if (results.length > 0) {
        const found = selectedTicketId
          ? results.find((t) => t.id === selectedTicketId)
          : null;
        const initial = found || results[0];
        setSelectedTicketId(initial.id);
        setSelectedTicket(initial);
      }
    } catch (err) {
      console.error('Failed to load support dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, [role, user?.id, statusFilter, searchParams]);

  // Load ticket conversation details when selection changes
  const handleSelectTicket = async (ticket) => {
    setSelectedTicketId(ticket.id);
    setSelectedTicket(ticket);
    setMobileView('details');

    try {
      setLoadingDetails(true);
      const detail = await supportService.getTicketById(ticket.id, {
        role,
        userId: user?.id,
      });
      if (detail) {
        setSelectedTicket(normalizeTicket(detail));
      }
    } catch (err) {
      console.log('Error refreshing ticket details:', err);
    } finally {
      setLoadingDetails(false);
    }
  };

  // Reply submission
  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedTicket) return;

    setSendingReply(true);
    try {
      const updated = await supportService.replyToTicket(selectedTicket.id, {
        content: replyText.trim(),
        sender: user,
      });
      const norm = normalizeTicket(updated);
      setSelectedTicket(norm);
      setTickets((prev) => prev.map((t) => (t.id === norm.id ? norm : t)));
      setReplyText('');
    } catch (err) {
      alert(err.message || 'Failed to send reply.');
    } finally {
      setSendingReply(false);
    }
  };

  // Action 1: Mark In Progress
  const handleMarkInProgress = async () => {
    if (!selectedTicket) return;
    try {
      const updated = await supportService.updateTicketStatus(
        selectedTicket.id,
        'in_progress',
        { role, operatorName: user?.fullName || 'Support Staff' }
      );
      const norm = normalizeTicket(updated);
      setSelectedTicket(norm);
      setTickets((prev) => prev.map((t) => (t.id === norm.id ? norm : t)));
      loadDashboardData();
    } catch (err) {
      alert(err.message || 'Failed to update status.');
    }
  };

  // Action 2: Assign Ticket (Managers / Leads)
  const handleAssignSubmit = async (e) => {
    e.preventDefault();
    if (!isLead) {
      alert('Principle of Least Privilege: Only Support Leads or Managers can assign or reassign tickets.');
      setShowAssignModal(false);
      return;
    }
    if (!assignedAgentName) return;

    try {
      const updated = await supportService.assignTicket(selectedTicket.id, {
        assignedStaffId: '',
        assignedTo: assignedAgentName,
      });
      const norm = normalizeTicket(updated);
      setSelectedTicket(norm);
      setTickets((prev) => prev.map((t) => (t.id === norm.id ? norm : t)));
      setShowAssignModal(false);
    } catch (err) {
      alert(err.message || 'Failed to assign ticket.');
    }
  };

  // Action 3: Escalate Ticket
  const handleEscalateSubmit = async (e) => {
    e.preventDefault();
    if (!escalateReason.trim() || !selectedTicket) return;

    try {
      const updated = await supportService.escalateTicket(selectedTicket.id, {
        reason: escalateReason.trim(),
        priority: 'high',
      });
      const norm = normalizeTicket(updated);
      setSelectedTicket(norm);
      setTickets((prev) => prev.map((t) => (t.id === norm.id ? norm : t)));
      setShowEscalateModal(false);
      setEscalateReason('');
      loadDashboardData();
    } catch (err) {
      alert(err.message || 'Failed to escalate ticket.');
    }
  };

  // Render Status Badge
  const renderStatusBadge = (status) => {
    switch (status) {
      case 'open':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FFEAEA] text-[#E91E63]">
            Open
          </span>
        );
      case 'in_progress':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#EBF3FF] text-[#2563EB]">
            In Progress
          </span>
        );
      case 'waiting_user':
      case 'waiting':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FEF3C7] text-[#D97706]">
            Waiting
          </span>
        );
      case 'resolved':
      case 'closed':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#D1FAE5] text-[#059669]">
            Resolved
          </span>
        );
      case 'escalated':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FEE2E2] text-[#DC2626] flex items-center gap-1">
            <Flame className="w-3 h-3 text-[#DC2626]" />
            Escalated
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
            {status}
          </span>
        );
    }
  };

  // Relative timestamp formatter
  const formatRelativeTime = (isoString) => {
    if (!isoString) return 'Recently';
    const diffMs = Date.now() - new Date(isoString).getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hr ago`;
    return `${Math.floor(diffHours / 24)} d ago`;
  };

  return (
    <div className="space-y-6">
      {/* 4 Summary Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Card 1: My Tickets */}
        <div className="bg-white rounded-3xl p-5 border border-[#F7E7EC] shadow-xs flex items-center gap-4 hover:shadow-sm transition">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF0F4] text-[#E91E63] flex items-center justify-center shrink-0">
            <Ticket className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
              {metrics.my_total}
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">
              My Tickets
            </p>
          </div>
        </div>

        {/* Card 2: Open */}
        <div className="bg-white rounded-3xl p-5 border border-[#F7E7EC] shadow-xs flex items-center gap-4 hover:shadow-sm transition">
          <div className="w-12 h-12 rounded-2xl bg-[#FFFBEB] text-[#F59E0B] flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
              {metrics.open}
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">
              Open
            </p>
          </div>
        </div>

        {/* Card 3: In Progress */}
        <div className="bg-white rounded-3xl p-5 border border-[#F7E7EC] shadow-xs flex items-center gap-4 hover:shadow-sm transition">
          <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center shrink-0">
            <RefreshCw className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
              {metrics.in_progress}
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">
              In Progress
            </p>
          </div>
        </div>

        {/* Card 4: Resolved */}
        <div className="bg-white rounded-3xl p-5 border border-[#F7E7EC] shadow-xs flex items-center gap-4 hover:shadow-sm transition">
          <div className="w-12 h-12 rounded-2xl bg-[#ECFDF5] text-[#10B981] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
              {metrics.resolved}
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">
              Resolved
            </p>
          </div>
        </div>
      </div>

      {/* 2-Column Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sub-Column: Ticket List (5 Columns on Desktop) */}
        <div
          className={`lg:col-span-5 bg-white rounded-3xl border border-[#F7E7EC] shadow-sm overflow-hidden flex flex-col ${
            mobileView === 'details' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* List Header & Filter */}
          <div className="p-5 border-b border-[#F7E7EC] flex items-center justify-between">
            <h2 className="text-base font-extrabold text-slate-900">
              My Tickets ({tickets.length})
            </h2>
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="appearance-none pl-3 pr-8 py-1.5 bg-slate-50 border border-slate-200/80 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-pink-500/20 cursor-pointer"
              >
                <option value="all">All Status</option>
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="waiting_user">Waiting</option>
                <option value="resolved">Resolved</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Ticket Rows */}
          <div className="p-3 space-y-2 max-h-[660px] overflow-y-auto">
            {loading ? (
              <div className="p-12 text-center text-slate-400 text-xs">
                Loading live ticket queue...
              </div>
            ) : tickets.length === 0 ? (
              <div className="p-12 text-center">
                <Ticket className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-bold text-slate-800">No tickets found</p>
                <p className="text-xs text-slate-400 mt-1">No items match your selected filter.</p>
              </div>
            ) : (
              tickets.map((t) => {
                const isSelected = selectedTicketId === t.id;
                return (
                  <div
                    key={t.id}
                    onClick={() => handleSelectTicket(t)}
                    className={`p-3.5 sm:p-4 rounded-2xl transition cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#FFEBF2] text-slate-900 shadow-xs'
                        : 'bg-white hover:bg-slate-50/80 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-2xl bg-[#FFF0F4] text-[#E91E63] flex items-center justify-center shrink-0 border border-pink-100/60">
                        <Ticket className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-sm text-slate-900 leading-tight">
                          {t.ticketNumber || t.id}
                        </div>
                        <div className="text-xs font-semibold text-slate-600 truncate mt-0.5">
                          {t.subject}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {renderStatusBadge(t.status)}
                      <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                        {formatRelativeTime(t.createdAt)}
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Sub-Column: Ticket Details & Messaging (7 Columns on Desktop) */}
        <div
          className={`lg:col-span-7 bg-white rounded-3xl border border-[#F7E7EC] shadow-sm flex flex-col overflow-hidden min-h-[660px] ${
            mobileView === 'list' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {selectedTicket ? (
            <div className="flex flex-col h-full">
              {/* Ticket Details Header */}
              <div className="p-6 border-b border-[#F7E7EC] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => setMobileView('list')}
                      className="p-1 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition"
                      title="Back to list"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                      {selectedTicket.ticketNumber || selectedTicket.id}
                    </span>
                  </div>
                  {renderStatusBadge(selectedTicket.status)}
                </div>

                <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug">
                  {selectedTicket.subject}
                </h3>

                <div className="flex flex-wrap items-center gap-5 text-xs text-slate-500 font-medium pt-1">
                  <span className="flex items-center gap-1.5 text-slate-700">
                    <User className="w-4 h-4 text-slate-400" />
                    <span className="font-bold">{selectedTicket.userName || 'Member'}</span>
                    <span className="text-slate-400">
                      ({selectedTicket.userRole === 'recruiter' ? 'Production Company' : 'Candidate'})
                    </span>
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-400">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span>{formatRelativeTime(selectedTicket.createdAt)}</span>
                  </span>
                </div>
              </div>

              {/* Chat Conversation Thread */}
              <div className="flex-1 p-6 overflow-y-auto space-y-5 max-h-[380px] bg-[#FCF8FA]/30">
                {(selectedTicket.messages || []).map((msg, index) => {
                  const isAgentMessage =
                    msg.senderRole === 'support_agent' ||
                    msg.senderRole === 'support_lead' ||
                    msg.senderRole === 'operations' ||
                    msg.senderRole === 'admin';

                  return (
                    <div
                      key={msg.id || index}
                      className={`flex gap-3 items-end ${
                        isAgentMessage ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      {/* Customer Avatar on left */}
                      {!isAgentMessage && (
                        <img
                          src={
                            selectedTicket.userAvatar ||
                            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
                          }
                          alt={selectedTicket.userName || 'Customer'}
                          className="w-9 h-9 rounded-full object-cover shrink-0 mb-1 border border-white shadow-xs ring-1 ring-pink-100"
                        />
                      )}

                      {/* Message Bubble Container */}
                      <div className="max-w-md space-y-1">
                        <div
                          className={`p-4 rounded-3xl text-xs sm:text-sm leading-relaxed shadow-xs ${
                            isAgentMessage
                              ? 'bg-[#FFEBF2] text-slate-900 border border-[#FFDCE6] rounded-br-none'
                              : 'bg-white text-slate-900 border border-[#F0E6EA] rounded-bl-none'
                          }`}
                        >
                          <p className="whitespace-pre-line">{msg.content}</p>

                          {/* Attachment Box if any */}
                          {msg.attachment && (
                            <div className="mt-3 p-2.5 rounded-2xl bg-white border border-[#F0E6EA] flex items-center gap-2.5 shadow-xs">
                              <FileImage className="w-4 h-4 text-[#E91E63]" />
                              <div className="flex items-center gap-1.5 text-xs">
                                <span className="font-bold text-slate-800">
                                  {typeof msg.attachment === 'object'
                                    ? msg.attachment.name || 'error_screenshot.png'
                                    : String(msg.attachment)}
                                </span>
                                <span className="text-slate-400">
                                  (
                                  {typeof msg.attachment === 'object' && msg.attachment.size
                                    ? msg.attachment.size
                                    : '842 KB'}
                                  )
                                </span>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Timestamp & Read Receipts */}
                        <div
                          className={`flex items-center gap-1.5 text-[11px] text-slate-400 px-1 ${
                            isAgentMessage ? 'justify-end' : 'justify-start'
                          }`}
                        >
                          <span>{msg.timestamp || '10:24 AM'}</span>
                          {isAgentMessage && (
                            <CheckCheck className="w-3.5 h-3.5 text-sky-500" />
                          )}
                        </div>
                      </div>

                      {/* Agent Avatar on right */}
                      {isAgentMessage && (
                        <img
                          src={
                            user?.avatar ||
                            'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
                          }
                          alt="Priya Sharma"
                          className="w-9 h-9 rounded-full object-cover shrink-0 mb-1 border border-white shadow-xs ring-1 ring-pink-100"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Reply Section */}
              <div className="p-4 bg-white border-t border-[#F7E7EC]">
                <form onSubmit={handleSendReply} className="flex items-center gap-3">
                  <button
                    type="button"
                    title="Attach file"
                    className="p-2.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition"
                  >
                    <Paperclip className="w-5 h-5" />
                  </button>

                  <input
                    type="text"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Type your reply..."
                    className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200/80 rounded-2xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-[#E91E63] transition"
                  />

                  <button
                    type="submit"
                    disabled={sendingReply || !replyText.trim()}
                    className="px-6 py-2.5 rounded-2xl bg-[#E91E63] hover:bg-[#D81B60] text-white text-xs sm:text-sm font-bold shadow-md shadow-pink-500/25 transition flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{sendingReply ? 'Sending...' : 'Send'}</span>
                  </button>
                </form>
              </div>

              {/* Three Main Ticket Actions (Footer Row) */}
              <div className="p-4 bg-[#FFF8FA] border-t border-[#F7E7EC] grid grid-cols-3 gap-3">
                {/* Action 1: Mark In Progress */}
                <button
                  type="button"
                  onClick={handleMarkInProgress}
                  className="py-2.5 px-3 rounded-2xl bg-white border border-[#F7E7EC] hover:border-pink-300 hover:bg-[#FFF0F4] text-xs font-bold text-slate-700 transition flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  <Check className="w-4 h-4 text-[#E91E63]" />
                  <span>Mark In Progress</span>
                </button>

                {/* Action 2: Assign (Managers/Leads) */}
                <button
                  type="button"
                  onClick={() => setShowAssignModal(true)}
                  className="py-2.5 px-3 rounded-2xl bg-white border border-[#F7E7EC] hover:border-pink-300 hover:bg-[#FFF0F4] text-xs font-bold text-slate-700 transition flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  <Users className="w-4 h-4 text-[#E91E63]" />
                  <span>Assign</span>
                </button>

                {/* Action 3: Escalate */}
                <button
                  type="button"
                  onClick={() => setShowEscalateModal(true)}
                  className="py-2.5 px-3 rounded-2xl bg-white border border-[#F7E7EC] hover:border-pink-300 hover:bg-[#FFF0F4] text-xs font-bold text-slate-700 transition flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  <ArrowUpRight className="w-4 h-4 text-[#E91E63]" />
                  <span>Escalate</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="p-16 text-center text-slate-400 my-auto">
              <Ticket className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <h4 className="text-base font-bold text-slate-900">Select a ticket to begin</h4>
              <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                Choose a ticket from the left panel to review messages and reply.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modal: Escalate Ticket */}
      {showEscalateModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center gap-2 text-[#E91E63] font-bold text-base">
              <Flame className="w-5 h-5" />
              <span>Escalate Ticket to Supervisor</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Provide a brief explanation for escalating this ticket to the manager or technical engineering team.
            </p>
            <textarea
              rows={3}
              value={escalateReason}
              onChange={(e) => setEscalateReason(e.target.value)}
              placeholder="e.g. S3 file upload 500 error reported by applicant; requires DevOps investigation."
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-[#E91E63]"
            />
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowEscalateModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleEscalateSubmit}
                disabled={!escalateReason.trim()}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-[#E91E63] text-white hover:bg-[#D81B60] shadow-sm transition disabled:opacity-50"
              >
                Confirm Escalation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Assign Ticket */}
      {showAssignModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center gap-2 text-[#E91E63] font-bold text-base">
              <Users className="w-5 h-5" />
              <span>Reassign Ticket</span>
            </div>
            {isLead ? (
              <form onSubmit={handleAssignSubmit} className="space-y-4">
                <p className="text-xs text-slate-600">
                  Select a support agent from your team roster to assign this ticket:
                </p>
                <select
                  value={assignedAgentName}
                  onChange={(e) => setAssignedAgentName(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-pink-500/20"
                >
                  <option value="">-- Choose Agent --</option>
                  <option value="Priya Sharma">Priya Sharma (Support Agent)</option>
                  <option value="Liam Patel (Support Agent)">Liam Patel (Support Agent)</option>
                  <option value="Elena Rostova (Support Lead)">Elena Rostova (Support Lead)</option>
                </select>
                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAssignModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!assignedAgentName}
                    className="px-5 py-2 rounded-xl text-xs font-bold bg-[#E91E63] text-white hover:bg-[#D81B60] shadow-sm transition disabled:opacity-50"
                  >
                    Save Assignment
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Under the <strong>Principle of Least Privilege</strong>, Level 1 Support Agents cannot reassign tickets to other staff members. If you need this inquiry reassigned, please use the <strong>Escalate</strong> button.
                </p>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowAssignModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 transition"
                  >
                    Understood
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SupportDashboardPage;
