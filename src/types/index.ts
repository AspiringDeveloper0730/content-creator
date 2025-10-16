export type Platform = 'twitter' | 'youtube';

export interface Post {
  id: string;
  title: string;
  content: string;
  platform: Platform;
  scheduledDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CalendarDay {
  date: Date;
  posts: Post[];
  isCurrentMonth: boolean;
  isToday: boolean;
}

export interface CalendarWeek {
  days: CalendarDay[];
}

export interface CalendarMonth {
  month: number;
  year: number;
  weeks: CalendarWeek[];
}