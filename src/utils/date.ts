import { format, formatDistanceToNow, isPast, parseISO } from 'date-fns';

export const formatDate = (date: string) => format(parseISO(date), 'MMM dd, yyyy');

export const formatRelative = (date: string) =>
  formatDistanceToNow(parseISO(date), { addSuffix: true });

export const isOverdue = (date: string) => isPast(parseISO(date));
