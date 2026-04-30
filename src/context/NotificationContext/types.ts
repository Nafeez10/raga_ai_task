export type NotificationType = 'info' | 'warning' | 'critical' | 'appointment';

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  type: NotificationType;
  read: boolean;
  timestamp: Date;
  url?: string;
}

export interface NotificationContextValue {
  notifications: AppNotification[];
  unreadCount: number;
  isPanelOpen: boolean;
  permissionStatus: NotificationPermission | 'unsupported';
  togglePanel: () => void;
  markAsRead: (id: string) => void;
  markAllRead: () => void;
  requestPermission: () => Promise<void>;
  sendLocalNotification: (title: string, body: string, url?: string) => void;
}
