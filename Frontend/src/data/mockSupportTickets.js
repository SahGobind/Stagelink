/**
 * StageLink Help & Support System — Mock Data & In-Memory Client Repository
 *
 * Isolated mock data for development.
 * Automatically synchronizes with localStorage and dispatches change events.
 */

export const CANDIDATE_CATEGORIES = [
  'Account & Login',
  'Profile & Verification',
  'Casting Applications',
  'Auditions',
  'Messages',
  'Technical Problem',
  'Report a Listing',
  'Other',
];

export const RECRUITER_CATEGORIES = [
  'Account & Login',
  'Company Verification',
  'Job / Casting Call Posting',
  'Listing Fees & Payments',
  'Job Publishing',
  'Applications & Candidate Ranking',
  'Shortlisting & Auditions',
  'Messages',
  'Technical Problem',
  'Other',
];

export const SUPPORT_STATUSES = {
  open: { label: 'Open', color: 'blue' },
  in_progress: { label: 'In Progress', color: 'amber' },
  waiting_user: { label: 'Waiting for User', color: 'purple' },
  resolved: { label: 'Resolved', color: 'emerald' },
  closed: { label: 'Closed', color: 'gray' },
};

export const SUPPORT_PRIORITIES = {
  low: { label: 'Low', color: 'gray' },
  normal: { label: 'Normal', color: 'blue' },
  high: { label: 'High', color: 'amber' },
  urgent: { label: 'Urgent', color: 'rose' },
};

export const INITIAL_SUPPORT_TICKETS = [
  {
    id: 'STG-1025',
    ticketNumber: 'STG-1025',
    userId: 'cand-ananya',
    userName: 'Ananya Sharma',
    userEmail: 'ananya@stagelink.com',
    userRole: 'candidate',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    companyName: '',
    category: 'Technical Problem',
    subject: 'Unable to upload portfolio',
    priority: 'high',
    status: 'open',
    assignedTo: 'Priya Sharma',
    assignedStaffId: 'supp-priya-1',
    createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
    lastReplyBy: 'Priya Sharma',
    lastReplyRole: 'support_agent',
    unreadForUser: false,
    unreadForStaff: false,
    messages: [
      {
        id: 'msg-1025-1',
        senderId: 'cand-ananya',
        senderName: 'Ananya Sharma',
        senderRole: 'candidate',
        content: 'I am trying to upload my portfolio, but the website keeps showing an error. Please help.',
        timestamp: '10:24 AM',
        attachment: {
          name: 'error_screenshot.png',
          size: '842 KB',
          type: 'image/png',
        },
      },
      {
        id: 'msg-1025-2',
        senderId: 'supp-priya-1',
        senderName: 'Priya Sharma',
        senderRole: 'support_agent',
        content:
          'Hello Ananya,\n\nThank you for contacting StageLink Support.\n\nPlease share the file type and size you are trying to upload. We will help you fix it.',
        timestamp: '10:32 AM',
        deliveryStatus: 'read',
        attachment: null,
      },
    ],
    notes: [],
    history: [
      { event: 'Ticket created', timestamp: '10:24 AM', actor: 'Ananya Sharma' },
      { event: 'Assigned to Priya Sharma', timestamp: '10:25 AM', actor: 'System' },
    ],
  },
  {
    id: 'STG-1024',
    ticketNumber: 'STG-1024',
    userId: 'cand-rohan',
    userName: 'Rohan Verma',
    userEmail: 'rohan@stagelink.com',
    userRole: 'candidate',
    companyName: '',
    category: 'Listing Fees & Payments',
    subject: 'Payment not working',
    priority: 'urgent',
    status: 'in_progress',
    assignedTo: 'Priya Sharma',
    assignedStaffId: 'supp-priya-1',
    createdAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    lastReplyBy: 'Rohan Verma',
    lastReplyRole: 'candidate',
    unreadForUser: false,
    unreadForStaff: true,
    messages: [
      {
        id: 'msg-1024-1',
        senderId: 'cand-rohan',
        senderName: 'Rohan Verma',
        senderRole: 'candidate',
        content: 'Payment deducted from my UPI but audition pass not active.',
        timestamp: '10:05 AM',
        attachment: null,
      },
    ],
    notes: [],
    history: [
      { event: 'Ticket created', timestamp: '10:05 AM', actor: 'Rohan Verma' },
      { event: 'Status changed to In Progress', timestamp: '10:10 AM', actor: 'Priya Sharma' },
    ],
  },
  {
    id: 'STG-1023',
    ticketNumber: 'STG-1023',
    userId: 'cand-kavita',
    userName: 'Kavita Rao',
    userEmail: 'kavita@stagelink.com',
    userRole: 'candidate',
    companyName: '',
    category: 'Profile & Verification',
    subject: 'Profile verification help',
    priority: 'normal',
    status: 'waiting_user',
    assignedTo: 'Priya Sharma',
    assignedStaffId: 'supp-priya-1',
    createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    lastReplyBy: 'Kavita Rao',
    lastReplyRole: 'candidate',
    unreadForUser: false,
    unreadForStaff: false,
    messages: [
      {
        id: 'msg-1023-1',
        senderId: 'cand-kavita',
        senderName: 'Kavita Rao',
        senderRole: 'candidate',
        content: 'Hello, I uploaded my ID proof yesterday for artist verification. How much time does it take?',
        timestamp: '09:30 AM',
        attachment: null,
      },
    ],
    notes: [],
    history: [{ event: 'Ticket created', timestamp: '09:30 AM', actor: 'Kavita Rao' }],
  },
  {
    id: 'STG-1022',
    ticketNumber: 'STG-1022',
    userId: 'rec-karan',
    userName: 'Karan Johar',
    userEmail: 'karan@dharma.com',
    userRole: 'recruiter',
    companyName: 'Dharma Productions',
    category: 'Job / Casting Call Posting',
    subject: 'Casting post update',
    priority: 'normal',
    status: 'resolved',
    assignedTo: 'Priya Sharma',
    assignedStaffId: 'supp-priya-1',
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    lastReplyBy: 'Karan Johar',
    lastReplyRole: 'recruiter',
    unreadForUser: false,
    unreadForStaff: false,
    messages: [
      {
        id: 'msg-1022-1',
        senderId: 'rec-karan',
        senderName: 'Karan Johar',
        senderRole: 'recruiter',
        content: 'Need to update the submission deadline for the lead actor casting call.',
        timestamp: '07:30 AM',
        attachment: null,
      },
      {
        id: 'msg-1022-2',
        senderId: 'supp-priya-1',
        senderName: 'Priya Sharma',
        senderRole: 'support_agent',
        content: 'The casting call deadline has been extended to November 30. Your post is now live.',
        timestamp: '08:00 AM',
        deliveryStatus: 'read',
        attachment: null,
      },
    ],
    notes: [],
    history: [
      { event: 'Ticket created', timestamp: '07:30 AM', actor: 'Karan Johar' },
      { event: 'Status changed to Resolved', timestamp: '08:00 AM', actor: 'Priya Sharma' },
    ],
  },
  {
    id: 'STG-1002',
    ticketNumber: 'STG-1002',
    userId: 'rec-apex',
    userName: 'Marcus Sterling',
    userEmail: 'recruiter@stagelink.com',
    userRole: 'recruiter',
    companyName: 'Apex Vision Studios',
    category: 'Listing Fees & Payments',
    subject: 'Juspay verification receipt confirmation for Apex Vision',
    priority: 'normal',
    status: 'open',
    assignedTo: 'Priya Sharma',
    assignedStaffId: 'supp-priya-1',
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    lastReplyBy: 'Marcus Sterling',
    lastReplyRole: 'recruiter',
    unreadForUser: false,
    unreadForStaff: true,
    messages: [
      {
        id: 'msg-1002-1',
        senderId: 'rec-apex',
        senderName: 'Marcus Sterling',
        senderRole: 'recruiter',
        content: 'Hi Team, we require an itemized VAT invoice for studio accounting records.',
        timestamp: '06:00 AM',
        attachment: null,
      },
    ],
    notes: [],
    history: [{ event: 'Ticket created', timestamp: '06:00 AM', actor: 'Marcus Sterling' }],
  },
  {
    id: 'STG-1003',
    ticketNumber: 'STG-1003',
    userId: 'cand-sophia',
    userName: 'Sophia Bennett',
    userEmail: 'sophia@stagelink.com',
    userRole: 'candidate',
    companyName: '',
    category: 'Technical Problem',
    subject: 'Playback stutter on uploaded 60fps showreel video',
    priority: 'normal',
    status: 'in_progress',
    assignedTo: 'Priya Sharma',
    assignedStaffId: 'supp-priya-1',
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    lastReplyBy: 'Sophia Bennett',
    lastReplyRole: 'candidate',
    unreadForUser: false,
    unreadForStaff: false,
    messages: [
      {
        id: 'msg-1003-1',
        senderId: 'cand-sophia',
        senderName: 'Sophia Bennett',
        senderRole: 'candidate',
        content: 'My 60fps audition showreel stutters in Safari preview.',
        timestamp: '05:00 AM',
        attachment: null,
      },
    ],
    notes: [],
    history: [{ event: 'Ticket created', timestamp: '05:00 AM', actor: 'Sophia Bennett' }],
  },
  {
    id: 'STG-1001',
    ticketNumber: 'STG-1001',
    userId: 'cand-aanya',
    userName: 'Aanya Sharma',
    userEmail: 'aanya@stagelink.com',
    userRole: 'candidate',
    companyName: '',
    category: 'Casting Applications',
    subject: 'Inquiry about self-tape upload format for Cyber Noir',
    priority: 'normal',
    status: 'resolved',
    assignedTo: 'Priya Sharma',
    assignedStaffId: 'supp-priya-1',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString(),
    lastReplyBy: 'Priya Sharma',
    lastReplyRole: 'support_agent',
    unreadForUser: false,
    unreadForStaff: false,
    messages: [
      {
        id: 'msg-1001-1',
        senderId: 'cand-aanya',
        senderName: 'Aanya Sharma',
        senderRole: 'candidate',
        content: 'Could you please confirm if 4K ProRes files are accepted or if I should compress to 1080p MP4?',
        timestamp: 'Yesterday 10:30 AM',
        attachment: null,
      },
    ],
    notes: [],
    history: [{ event: 'Ticket created', timestamp: 'Yesterday 10:30 AM', actor: 'Aanya Sharma' }],
  },
  {
    id: 'STG-1004',
    ticketNumber: 'STG-1004',
    userId: 'cand-vikram',
    userName: 'Vikram Seth',
    userEmail: 'vikram@stagelink.com',
    userRole: 'candidate',
    companyName: '',
    category: 'Profile & Verification',
    subject: 'Passport proof re-verification review',
    priority: 'normal',
    status: 'resolved',
    assignedTo: 'Priya Sharma',
    assignedStaffId: 'supp-priya-1',
    createdAt: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
    lastReplyAt: new Date(Date.now() - 30 * 60 * 60 * 1000).toISOString(),
    lastReplyBy: 'Priya Sharma',
    lastReplyRole: 'support_agent',
    unreadForUser: false,
    unreadForStaff: false,
    messages: [
      {
        id: 'msg-1004-1',
        senderId: 'cand-vikram',
        senderName: 'Vikram Seth',
        senderRole: 'candidate',
        content: 'I submitted my re-scanned passport page for agency badge verification.',
        timestamp: '2 days ago',
        attachment: null,
      },
    ],
    notes: [],
    history: [{ event: 'Ticket created', timestamp: '2 days ago', actor: 'Vikram Seth' }],
  },
];

const STORAGE_KEY = 'starcast_support_tickets';

export const getStoredSupportTickets = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        if (parsed.some((t) => t.id === 'STG-1025' || t.ticketNumber === 'STG-1025')) {
          return parsed;
        }
      }
    }
  } catch (e) {
    console.warn('Failed reading support tickets from storage', e);
  }
  return INITIAL_SUPPORT_TICKETS;
};

export const saveStoredSupportTickets = (tickets) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
    window.dispatchEvent(new CustomEvent('starcast_support_updated'));
  } catch (e) {
    console.warn('Failed saving support tickets', e);
  }
};

export const getNextTicketNumber = (tickets) => {
  const existingNums = tickets
    .map((t) => {
      const match = (t.ticketNumber || t.id || '').match(/STG-(\d+)/);
      return match ? parseInt(match[1], 10) : 1000;
    })
    .filter((n) => !isNaN(n));
  const max = existingNums.length > 0 ? Math.max(...existingNums) : 1004;
  return `STG-${max + 1}`;
};
