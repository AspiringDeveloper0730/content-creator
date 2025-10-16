import React, { useState } from 'react';
import type { CalendarDay as CalendarDayType, Post } from '../types';
import PostCard from './PostCard';
import PostModal from './PostModal';

interface CalendarDayProps {
  day: CalendarDayType;
  onPostsChange: () => void;
}

const CalendarDay: React.FC<CalendarDayProps> = ({ day, onPostsChange }) => {
  const [showModal, setShowModal] = useState(false);
  
  const dayNumber = day.date.getDate();
  
  const dayClasses = [
    'min-h-32 p-2 border-r border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors',
    !day.isCurrentMonth && 'bg-gray-50 text-gray-400',
    day.isToday && 'bg-blue-50 border-blue-200',
  ].filter(Boolean).join(' ');

  const handleDayClick = () => {
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    onPostsChange();
  };

  return (
    <>
      <div className={dayClasses} onClick={handleDayClick}>
        <div className="flex justify-between items-start mb-2">
          <span className={`font-semibold ${day.isToday ? 'text-blue-600' : ''}`}>
            {dayNumber}
          </span>
          {day.posts.length > 0 && (
            <span className="bg-blue-500 text-white text-xs rounded-full px-2 py-1">
              {day.posts.length}
            </span>
          )}
        </div>
        
        <div className="space-y-1">
          {day.posts.slice(0, 2).map(post => (
            <PostCard key={post.id} post={post} compact />
          ))}
          {day.posts.length > 2 && (
            <div className="text-xs text-gray-500">
              +{day.posts.length - 2} more
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <PostModal
          date={day.date}
          posts={day.posts}
          onClose={handleModalClose}
        />
      )}
    </>
  );
};

export default CalendarDay;