import { useState, useEffect, useCallback, type ReactNode } from "react";
import { getToken, onMessage } from "firebase/messaging";
import { toast } from "sonner";
import { getFirebaseMessaging } from "@/firebase/config";
import { NotificationContext } from "./NotificationContext";
import { useServiceWorker } from "./useServiceWorker";
import { DEMO_NOTIFICATIONS } from "./mockNotifications";
import type { AppNotification } from "./types";
import { useAuth } from "../AuthContext";

interface Props {
  children: ReactNode;
}

const VAPID_KEY = import.meta.env.VITE_FIREBASE_VAPID_KEY as string | undefined;

const getDefaultPermissionStatus = () => {
  if (!("Notification" in window)) {
    return "unsupported";
  }
  return Notification.permission;
};

const NotificationProvider = ({ children }: Props) => {
  const { user } = useAuth();

  const [notifications, setNotifications] =
    useState<AppNotification[]>(DEMO_NOTIFICATIONS);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [permissionStatus, setPermissionStatus] = useState<
    NotificationPermission | "unsupported"
  >(getDefaultPermissionStatus());

  useServiceWorker();

  useEffect(() => {
    if (user && user.emailVerified) {
      const firstCritical = DEMO_NOTIFICATIONS.find(
        (n) => !n.read && n.type === "critical",
      );
      if (!firstCritical) return;
      const timerId = setTimeout(() => {
        toast.error(firstCritical.title, { description: firstCritical.body });
      }, 2000);
      return () => clearTimeout(timerId);
    }
  }, [user]);

  useEffect(() => {
    if (!user?.emailVerified || permissionStatus !== "granted" || !VAPID_KEY) return;

    let unsubscribeOnMessage: (() => void) | undefined;

    (async () => {
      const messaging = await getFirebaseMessaging();
      if (!messaging) return;

      try {
        const fcmToken = await getToken(messaging, { vapidKey: VAPID_KEY });
        console.info("[FCM] Device token:", fcmToken);
      } catch {
        /* empty */
      }

      unsubscribeOnMessage = onMessage(messaging, (payload) => {
        const title = payload.notification?.title ?? "Health View";
        const body = payload.notification?.body ?? "";
        const url = payload.fcmOptions?.link;

        const incomingNotification: AppNotification = {
          id: `fcm-${Date.now()}`,
          title,
          body,
          type: "info",
          read: false,
          timestamp: new Date(),
          url,
        };

        setNotifications((prev) => [incomingNotification, ...prev]);
        toast.info(title, { description: body });
      });
    })();

    return () => unsubscribeOnMessage?.();
  }, [user?.emailVerified, permissionStatus]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const togglePanel = useCallback(() => setIsPanelOpen((prev) => !prev), []);

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const requestPermission = useCallback(async () => {
    if (!("Notification" in window)) return;
    const result = await Notification.requestPermission();
    setPermissionStatus(result);
    if (result === "granted") toast.success("Push notifications enabled!");
  }, []);

  const sendLocalNotification = useCallback(
    (title: string, body: string, url?: string) => {
      const newNotification: AppNotification = {
        id: `local-${Date.now()}`,
        title,
        body,
        type: "info",
        read: false,
        timestamp: new Date(),
        url,
      };
      setNotifications((prev) => [newNotification, ...prev]);
      toast.info(title, { description: body });

      if (permissionStatus === "granted" && "Notification" in window) {
        new Notification(title, { body, icon: "/favicon.ico" });
      }
    },
    [permissionStatus],
  );

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        isPanelOpen,
        permissionStatus,
        togglePanel,
        markAsRead,
        markAllRead,
        requestPermission,
        sendLocalNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export default NotificationProvider;
