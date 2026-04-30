import type { AppNotification } from './types';

export const DEMO_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n1',
    title: 'Critical Patient Alert',
    body: 'David Kim (ICU) — vitals need immediate review',
    type: 'critical',
    read: false,
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    url: '/patients',
  },
  {
    id: 'n2',
    title: 'Appointment Reminder',
    body: 'Sarah Johnson — follow-up in 30 minutes (Cardiology)',
    type: 'appointment',
    read: false,
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    url: '/patients',
  },
  {
    id: 'n3',
    title: 'Lab Results Ready',
    body: "James Anderson's PET scan results are available",
    type: 'info',
    read: false,
    timestamp: new Date(Date.now() - 60 * 60 * 1000),
    url: '/patients',
  },
  {
    id: 'n4',
    title: 'Discharge Notice',
    body: 'Emma Thompson has been successfully discharged',
    type: 'info',
    read: true,
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    url: '/patients',
  },
];
