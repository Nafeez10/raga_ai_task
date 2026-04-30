import { useEffect, useRef, useState } from 'react';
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

  const [visible, setVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    if (isPanelOpen) {
      setIsExiting(false);
      setVisible(true);
      hasMountedRef.current = true;
    } else if (hasMountedRef.current) {
      setIsExiting(true);

      const exitTimer = setTimeout(() => {
        setVisible(false);
        setIsExiting(false);
        hasMountedRef.current = false;
      }, 230);

      return () => clearTimeout(exitTimer);
    }
  }, [isPanelOpen]);

  if (!visible) return null;

  const unreadCount = notifications.filter((notification) => !notification.read).length;

  const showPermissionBanner =
    permissionStatus !== 'granted' && permissionStatus !== 'unsupported';

  return (
    <div
      className={cn(
        'fixed right-4 top-16 z-50 w-80 rounded-xl border bg-background shadow-lg',
        isExiting ? 'animate-slide-out-up' : 'animate-slide-in-down',
      )}
    >
      {/* Header */}
      <div className='flex items-center justify-between p-4'>
        <div className='flex items-center gap-2'>
          <Bell className='h-4 w-4' />
          <span className='text-sm font-semibold'>Notifications</span>
          <Badge variant='secondary' className='text-xs'>
            {unreadCount} new
          </Badge>
        </div>

        <div className='flex items-center gap-1'>
          <Button
            variant='ghost'
            size='icon'
            className='h-7 w-7'
            onClick={markAllRead}
            aria-label='Mark all as read'
          >
            <CheckCheck className='h-3.5 w-3.5' />
          </Button>

          <Button
            variant='ghost'
            size='icon'
            className='h-7 w-7'
            onClick={togglePanel}
            aria-label='Close notifications'
          >
            <X className='h-3.5 w-3.5' />
          </Button>
        </div>
      </div>

      {/* Push permission banner */}
      {showPermissionBanner && (
        <>
          <Separator />
          <div className='p-3'>
            <Button
              variant='outline'
              size='sm'
              className='w-full gap-2 text-xs'
              onClick={requestPermission}
            >
              <BellOff className='h-3 w-3' />
              Enable push notifications
            </Button>
          </div>
        </>
      )}

      <Separator />

      {/* Notification list */}
      <div className='max-h-96 overflow-y-auto'>
        {notifications.length === 0 ? (
          <div className='flex flex-col items-center gap-2 p-8 text-center text-muted-foreground'>
            <Bell className='h-8 w-8 opacity-20' />
            <p className='text-sm'>No notifications</p>
          </div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification.id}
              className={cn(
                'flex cursor-pointer items-start gap-3 border-b p-3 transition-colors last:border-0 hover:bg-muted/50',
                !notification.read && 'bg-muted/20',
              )}
            >
              <div
                className={cn(
                  'mt-1 h-2 w-2 shrink-0 rounded-full',
                  TYPE_DOT_COLOR[notification.type],
                )}
              />

              <div className='min-w-0 flex-1'>
                <p
                  className={cn(
                    'text-xs font-medium',
                    !notification.read && 'font-semibold',
                  )}
                >
                  {notification.title}
                </p>
                <p className='mt-0.5 line-clamp-2 text-xs text-muted-foreground'>
                  {notification.body}
                </p>
                <p className='mt-1 text-[10px] text-muted-foreground'>
                  {formatRelative(notification.timestamp.toISOString())}
                </p>
              </div>

              {!notification.read && (
                <Button
                  variant='ghost'
                  size='icon'
                  className='h-6 w-6 shrink-0'
                  onClick={() => markAsRead(notification.id)}
                  aria-label='Mark as read'
                >
                  <Check className='h-3 w-3' />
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
