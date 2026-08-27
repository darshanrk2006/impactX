import { create } from 'zustand';
import { User, UserRole, CitizenQuery } from '../types';
import { DEMO_USERS } from '../data/users';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'ALERT' | 'SUCCESS' | 'INFO' | 'ACTION';
  read: boolean;
  link?: string;
}

const INITIAL_CITIZEN_QUERIES: CitizenQuery[] = [
  {
    id: 'query-1',
    problemId: 'prob-water-kanchipuram',
    problemTitle: 'Seasonal Drinking Water Scarcity & Unmonitored Supply (Kanchipuram)',
    citizenName: 'Priya Raman',
    citizenPhone: '+91 98412 87654',
    village: 'Kanchipuram North Hamlet (Ward 4)',
    category: 'WATER_PRESSURE',
    queryText: 'After the LoRa sensor was attached to overhead tank 1, water pressure dropped in West street during morning distribution. Is calibration needed?',
    status: 'RESOLVED',
    assignedTo: 'Arjun Kumar (REC Team Lead)',
    createdAt: 'Yesterday, 4:30 PM',
    responses: [
      {
        id: 'resp-1',
        responderName: 'Arjun Kumar',
        responderRole: 'Student Lead • REC HydroInnovators',
        message: 'Vanakkam Priya Mam, we inspected the inline ultrasonic transducer. It was creating a slight backpressure. We recalibrated the valve threshold. Morning supply at 6:00 AM will flow at full 2.4 bar pressure.',
        createdAt: 'Yesterday, 6:15 PM'
      },
      {
        id: 'resp-2',
        responderName: 'Dr. Suresh Kumar',
        responderRole: 'Senior Hydrologist Mentor • IIT Madras',
        message: 'Confirmed. Telemetry graph shows clean flow rate without cavitation. Thank you for reporting this promptly.',
        createdAt: 'Yesterday, 7:00 PM'
      }
    ]
  },
  {
    id: 'query-2',
    problemId: 'prob-water-kanchipuram',
    problemTitle: 'Seasonal Drinking Water Scarcity & Unmonitored Supply (Kanchipuram)',
    citizenName: 'Murugan S. (Valve Operator)',
    citizenPhone: '+91 94441 23490',
    village: 'Kanchipuram East Hamlet (Ward 2)',
    category: 'SCHEDULE_DELAY',
    queryText: 'Power cut occurred between 2 PM to 5 PM today. Will the overhead tank fill before the 6 AM morning release tomorrow?',
    status: 'UNDER_REVIEW',
    assignedTo: 'REC HydroInnovators Cell',
    createdAt: 'Today, 2:10 PM',
    responses: [
      {
        id: 'resp-3',
        responderName: 'Rahul Sharma',
        responderRole: 'IoT Systems Lead • REC',
        message: 'The solar battery buffer automatically switched on the auxiliary DC solar pump at 3:15 PM. Tank is currently at 82% (41,000 Litres). Morning supply will release on time as scheduled.',
        createdAt: 'Today, 3:30 PM'
      }
    ]
  }
];

interface UserState {
  currentUser: User;
  allUsers: User[];
  isLoggedIn: boolean;
  authRole: 'CITIZEN' | 'ADMIN' | 'STUDENT' | 'MENTOR' | 'INDUSTRY' | 'GUEST';
  citizenQueries: CitizenQuery[];
  notifications: NotificationItem[];
  
  setCurrentUser: (user: User) => void;
  switchRole: (role: UserRole) => void;
  switchUserById: (userId: string) => void;
  loginAsCitizen: (userId?: string) => void;
  loginAsAdmin: (adminId?: string) => void;
  logout: () => void;
  markNotificationAsRead: (id: string) => void;
  addNotification: (item: Omit<NotificationItem, 'id' | 'read' | 'time'>) => void;
  raiseCitizenQuery: (query: Omit<CitizenQuery, 'id' | 'createdAt' | 'status' | 'responses'>) => CitizenQuery;
  replyToCitizenQuery: (queryId: string, message: string, responderName: string, responderRole: string) => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  currentUser: DEMO_USERS[0], // Default: Priya Raman (Citizen)
  allUsers: DEMO_USERS,
  isLoggedIn: false,
  authRole: 'GUEST',
  citizenQueries: INITIAL_CITIZEN_QUERIES,
  notifications: [
    {
      id: 'notif-1',
      title: 'Problem DNA Generated',
      message: 'Your water scarcity challenge DNA was generated with 88% completeness score.',
      time: '10 mins ago',
      type: 'SUCCESS',
      read: false,
      link: '/my-issues'
    },
    {
      id: 'notif-2',
      title: 'Query Answered by Student Lead',
      message: 'Arjun Kumar (REC) replied to your query regarding tank pressure calibration.',
      time: '1 hour ago',
      type: 'INFO',
      read: false,
      link: '/raise-query'
    },
    {
      id: 'notif-3',
      title: 'Impact Passport Issued',
      message: 'Tiruvallur Water Pilot achieved 89% impact confidence seal.',
      time: '1 day ago',
      type: 'SUCCESS',
      read: true,
      link: '/impact-passports'
    }
  ],

  setCurrentUser: (user: User) => set({ 
    currentUser: user,
    isLoggedIn: true,
    authRole: user.role === 'CITIZEN' ? 'CITIZEN' : (user.role === 'ADMIN' ? 'ADMIN' : 'STUDENT')
  }),

  switchRole: (role: UserRole) => {
    const user = DEMO_USERS.find(u => u.role === role) || DEMO_USERS[0];
    set({ 
      currentUser: user,
      isLoggedIn: true,
      authRole: role === 'CITIZEN' ? 'CITIZEN' : (role === 'ADMIN' ? 'ADMIN' : 'STUDENT')
    });
  },

  switchUserById: (userId: string) => {
    const user = DEMO_USERS.find(u => u.id === userId) || DEMO_USERS[0];
    set({ 
      currentUser: user,
      isLoggedIn: true,
      authRole: user.role === 'CITIZEN' ? 'CITIZEN' : (user.role === 'ADMIN' ? 'ADMIN' : 'STUDENT')
    });
  },

  loginAsCitizen: (userId = 'user-priya-raman') => {
    const user = DEMO_USERS.find(u => u.id === userId) || DEMO_USERS[0];
    set({
      currentUser: user,
      isLoggedIn: true,
      authRole: 'CITIZEN'
    });
  },

  loginAsAdmin: (adminId = 'user-admin') => {
    const user = DEMO_USERS.find(u => u.id === adminId) || DEMO_USERS.find(u => u.role === 'ADMIN') || DEMO_USERS[0];
    set({
      currentUser: user,
      isLoggedIn: true,
      authRole: 'ADMIN'
    });
  },

  logout: () => {
    set({
      isLoggedIn: false,
      authRole: 'GUEST'
    });
  },

  markNotificationAsRead: (id: string) => {
    set({
      notifications: get().notifications.map(n => n.id === id ? { ...n, read: true } : n)
    });
  },

  addNotification: (item) => {
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      time: 'Just now',
      read: false,
      ...item
    };
    set({
      notifications: [newNotif, ...get().notifications]
    });
  },

  raiseCitizenQuery: (queryData) => {
    const newQuery: CitizenQuery = {
      id: `query-${Date.now()}`,
      createdAt: 'Just now',
      status: 'OPEN',
      assignedTo: 'REC HydroInnovators Student Cell',
      responses: [],
      ...queryData
    };

    set({
      citizenQueries: [newQuery, ...get().citizenQueries]
    });

    get().addNotification({
      title: 'Query Submitted to Student Team',
      message: `Your query regarding "${queryData.category}" has been sent to Arjun Kumar (REC) and Panchayat cell.`,
      type: 'SUCCESS',
      link: '/raise-query'
    });

    return newQuery;
  },

  replyToCitizenQuery: (queryId, message, responderName, responderRole) => {
    const newResp = {
      id: `resp-${Date.now()}`,
      responderName,
      responderRole,
      message,
      createdAt: 'Just now'
    };

    set({
      citizenQueries: get().citizenQueries.map(q => {
        if (q.id === queryId) {
          return {
            ...q,
            status: 'RESOLVED',
            responses: [...q.responses, newResp]
          };
        }
        return q;
      })
    });
  }
}));
