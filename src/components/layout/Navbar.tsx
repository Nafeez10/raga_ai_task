import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bell, LogOut, Menu, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import ThemeToggle from '@/components/theme-toggle';
import { useAuth } from '@/context/AuthContext';
import { useNotifications } from '@/context/NotificationContext';
import { NAV_LINKS } from '@/constants/navigation';
import { getInitials } from '@/utils/user';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const { unreadCount, togglePanel } = useNotifications();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarClosing, setSidebarClosing] = useState(false);

  const displayName = user?.displayName ?? user?.email ?? 'Account';
  const subLabel = user?.displayName ? user.email : null;

  const openSidebar = () => setSidebarOpen(true);

  const closeSidebar = () => {
    setSidebarClosing(true);
    setTimeout(() => {
      setSidebarOpen(false);
      setSidebarClosing(false);
    }, 290);
  };

  return (
    <>
      <header className='sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'>
        <div className='container mx-auto flex h-14 items-center px-4'>

          {/* Hamburger — mobile only */}
          <Button
            variant='ghost'
            size='icon'
            className='mr-2 md:hidden'
            onClick={openSidebar}
            aria-label='Open menu'
          >
            <Menu className='h-5 w-5' />
          </Button>

          <Link
            to='/dashboard'
            className='flex items-center gap-2 font-semibold text-primary'
          >
            <div className='flex h-7 w-7 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground'>
              H
            </div>
            <span className='text-sm'>Health View</span>
          </Link>

          <Separator orientation='vertical' className='mx-4 h-6 hidden md:block' />

          {/* Desktop nav */}
          <nav className='hidden md:flex items-center gap-1'>
            {NAV_LINKS.map(({ href, label, icon: Icon }) => {
              const isActive = location.pathname === href;

              return (
                <Link key={href} to={href}>
                  <Button
                    variant={isActive ? 'secondary' : 'ghost'}
                    size='sm'
                    className={cn('gap-2', isActive && 'font-medium')}
                  >
                    <Icon className='h-4 w-4' />
                    {label}
                  </Button>
                </Link>
              );
            })}
          </nav>

          <div className='ml-auto flex items-center gap-2'>
            <ThemeToggle />

            {/* Notification bell */}
            <Button
              variant='ghost'
              size='icon'
              className='relative'
              onClick={togglePanel}
              aria-label='Notifications'
            >
              <Bell className='h-4 w-4' />
              {unreadCount > 0 && (
                <span className='absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground'>
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </Button>

            {/* User dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className='h-8 w-8 cursor-pointer'>
                  <AvatarFallback className='bg-primary text-xs text-primary-foreground'>
                    {getInitials(user?.displayName ?? user?.email ?? null)}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>

              <DropdownMenuContent align='end' className='w-52'>
                <DropdownMenuLabel className='font-normal'>
                  <p className='text-sm font-semibold truncate'>{displayName}</p>
                  {subLabel && (
                    <p className='text-xs text-muted-foreground truncate'>{subLabel}</p>
                  )}
                </DropdownMenuLabel>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  className='text-destructive focus:text-destructive focus:bg-destructive/10'
                  onClick={logout}
                >
                  <LogOut className='h-4 w-4' />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

        </div>
      </header>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className='fixed inset-0 z-50 flex md:hidden'
          role='dialog'
          aria-modal='true'
        >
          {/* Backdrop */}
          <div
            className={cn(
              'absolute inset-0 bg-black/50',
              sidebarClosing ? 'animate-fade-out' : 'animate-fade-in',
            )}
            onClick={closeSidebar}
            aria-hidden='true'
          />

          {/* Drawer */}
          <div
            className={cn(
              'relative z-10 flex w-64 flex-col bg-background shadow-xl',
              sidebarClosing ? 'animate-slide-out-left' : 'animate-slide-in-left',
            )}
          >
            <div className='flex h-14 items-center justify-between border-b px-4'>
              <Link
                to='/dashboard'
                className='flex items-center gap-2 font-semibold text-primary'
                onClick={closeSidebar}
              >
                <div className='flex h-7 w-7 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground'>
                  H
                </div>
                <span className='text-sm'>Health View</span>
              </Link>

              <Button
                variant='ghost'
                size='icon'
                onClick={closeSidebar}
                aria-label='Close menu'
              >
                <X className='h-5 w-5' />
              </Button>
            </div>

            <nav className='flex flex-col gap-1 p-3'>
              {NAV_LINKS.map(({ href, label, icon: Icon }) => {
                const isActive = location.pathname === href;

                return (
                  <Link key={href} to={href} onClick={closeSidebar}>
                    <Button
                      variant={isActive ? 'secondary' : 'ghost'}
                      size='sm'
                      className={cn('w-full justify-start gap-2', isActive && 'font-medium')}
                    >
                      <Icon className='h-4 w-4' />
                      {label}
                    </Button>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
