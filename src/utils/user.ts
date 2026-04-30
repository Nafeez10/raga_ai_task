export const getDisplayName = (
  user: { displayName?: string | null; email?: string | null } | null,
  fallback = 'Doctor',
): string => user?.displayName ?? user?.email?.split('@')[0] ?? fallback;

export const getInitials = (name: string | null): string => {
  if (!name) return 'U';
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};
