import type { CalendarDay, CalendarWeek, CalendarMonth, Post } from '../types';

export const generateCalendarMonth = (year: number, month: number, posts: Post[]): CalendarMonth => {
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const firstDayOfWeek = firstDayOfMonth.getDay(); // 0 = Sunday
  const daysInMonth = lastDayOfMonth.getDate();
  
  const weeks: CalendarWeek[] = [];
  let currentWeek: CalendarDay[] = [];
  
  // Add days from previous month to fill the first week
  const prevMonth = month === 0 ? 11 : month - 1;
  const prevYear = month === 0 ? year - 1 : year;
  const daysInPrevMonth = new Date(prevYear, prevMonth + 1, 0).getDate();
  
  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    const date = new Date(prevYear, prevMonth, daysInPrevMonth - i);
    currentWeek.push(createCalendarDay(date, posts, false));
  }
  
  // Add days from current month
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    currentWeek.push(createCalendarDay(date, posts, true));
    
    if (currentWeek.length === 7) {
      weeks.push({ days: currentWeek });
      currentWeek = [];
    }
  }
  
  // Add days from next month to fill the last week
  const nextMonth = month === 11 ? 0 : month + 1;
  const nextYear = month === 11 ? year + 1 : year;
  let nextMonthDay = 1;
  
  while (currentWeek.length < 7) {
    const date = new Date(nextYear, nextMonth, nextMonthDay);
    currentWeek.push(createCalendarDay(date, posts, false));
    nextMonthDay++;
  }
  
  if (currentWeek.length > 0) {
    weeks.push({ days: currentWeek });
  }
  
  return { month, year, weeks };
};

const createCalendarDay = (date: Date, posts: Post[], isCurrentMonth: boolean): CalendarDay => {
  const today = new Date();
  const isToday = isSameDay(date, today);
  
  const dayPosts = posts.filter(post => isSameDay(post.scheduledDate, date));
  
  return {
    date,
    posts: dayPosts,
    isCurrentMonth,
    isToday,
  };
};

const isSameDay = (date1: Date, date2: Date): boolean => {
  return date1.getFullYear() === date2.getFullYear() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getDate() === date2.getDate();
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const formatMonthYear = (month: number, year: number): string => {
  const date = new Date(year, month);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
};