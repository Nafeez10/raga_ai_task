import { Bell, BellOff, Check, CheckCheck, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { formatRelative } from '@/utils/date';
import { useNotifications } from '@/context/NotificationContext';
import type { NotificationType } from '@/context/NotificationContext';

const TYPE_DOT_COLOR: Record<NotificationType, string> = {
  critical: 'bg-red-500',
  warning: 'bg-yellow-500',
  appointment: 'bg-blue-500',
  info: 'bg-green-500',
};

const NotificationPanel = () => {
  const {
    notifications,
    isPanelOpen,
    togglePanel,
    markAsRead,
    markAllRead,
    requestPermission,
    permissionStatus,
  } = useNotifications();

  if (!isPanelOpen) return null;

  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div className="fixed right-4 top-16 z-50 w-80 rounded-xl border bg-background shadow-lg">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4" />
          <span className="text-sm font-semibold">Notifications</span>
          <Badge variant="secondary" className="text-xs">
            {unread} new
          </Badge>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={markAllRead}>
            <CheckCheck className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={togglePanel}>
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {permissionStatus !== 'granted' && permissionStatus !== 'unsupported' && (
        <>
          <Separator />
          <div className="p-3">
            <Button
              variant="outline"
              size="sm"
              className="w-full gap-2 text-xs"
              onClick={requestPermission}
            >
              <BellOff className="h-3 w-3" />
              Enable push notifications
            </Button>
          </div>
        </>
      )}

      <Separator />

      <div className="max-h-96 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center gap-2 p-8 text-center text-muted-foreground">
            <Bell className="h-8 w-8 opacity-20" />
            <p className="text-sm">No notifications</p>
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              className={cn(
                'flex cursor-pointer items-start gap-3 border-b p-3 transition-colors last:border-0 hover:bg-muted/50',
                !notif.read && 'bg-muted/20',
              )}
            >
              <div
                className={cn(
                  'mt-1 h-2 w-2 shrink-0 rounded-full',
                  TYPE_DOT_COLOR[notif.type],
                )}
              />
              <div className="min-w-0 flex-1">
                <p className={cn('text-xs font-medium', !notif.read && 'font-semibold')}>
                  {notif.title}
                </p>
                <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{notif.body}</p>
                <p className="mt-1 text-[10px] text-muted-foreground">
                  {formatRelative(notif.timestamp.toISOString())}
                </p>
              </div>
              {!notif.read && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 shrink-0"
                  onClick={() => markAsRead(notif.id)}
                >
                  <Check className="h-3 w-3" />
                </Button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationPanel;
