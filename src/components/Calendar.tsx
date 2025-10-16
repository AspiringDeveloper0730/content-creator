import React, { useState, useEffect } from 'react';
import type { CalendarMonth, Post } from '../types';
import { generateCalendarMonth, formatMonthYear } from '../utils/calendar';
import { loadPosts } from '../utils/localStorage';
import CalendarDay from './CalendarDay';

const Calendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [posts, setPosts] = useState<Post[]>([]);
  const [calendarMonth, setCalendarMonth] = useState<CalendarMonth | null>(null);

  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  useEffect(() => {
    const loadedPosts = loadPosts();
    setPosts(loadedPosts);
  }, []);

  useEffect(() => {
    const calendar = generateCalendarMonth(currentYear, currentMonth, posts);
    setCalendarMonth(calendar);
  }, [currentMonth, currentYear, posts]);

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const refreshPosts = () => {
    const loadedPosts = loadPosts();
    setPosts(loadedPosts);
  };

  if (!calendarMonth) {
    return <div>Loading...</div>;
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">
          {formatMonthYear(currentMonth, currentYear)}
        </h1>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={goToPreviousMonth}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Previous
          </button>
          
          <button
            onClick={goToToday}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
          >
            Today
          </button>
          
          <button
            onClick={goToNextMonth}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Next
          </button>
        </div>
      </div>

      {/* Days of Week Header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="p-3 text-center font-semibold text-gray-600 bg-gray-50 rounded-t-lg">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        {calendarMonth.weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="grid grid-cols-7">
            {week.days.map((day, dayIndex) => (
              <CalendarDay
                key={`${day.date.getTime()}-${dayIndex}`}
                day={day}
                onPostsChange={refreshPosts}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;