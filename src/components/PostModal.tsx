import React, { useState } from 'react';
import type { Post, Platform } from '../types';
import { formatDate } from '../utils/calendar';
import { addPost, deletePost } from '../utils/localStorage';
import PostCard from './PostCard';
import PostForm from './PostForm';

interface PostModalProps {
  date: Date;
  posts: Post[];
  onClose: () => void;
}

const PostModal: React.FC<PostModalProps> = ({ date, posts, onClose }) => {
  const [showForm, setShowForm] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<string>('');

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleDeletePost = (postId: string) => {
    deletePost(postId);
    onClose(); // Refresh the calendar
  };

  const handleCopy = (content: string) => {
    setCopyFeedback('Copied!');
    setTimeout(() => setCopyFeedback(''), 2000);
  };

  const handlePostCreated = () => {
    setShowForm(false);
    onClose(); // Refresh the calendar
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 min-h-screen"
      onClick={handleOverlayClick}
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
    >
      <div 
        className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col border border-gray-200 mx-auto my-auto"
        style={{ backgroundColor: 'white' }}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {formatDate(date)}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {posts.length} {posts.length === 1 ? 'post' : 'posts'} scheduled
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowForm(true)}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
            >
              Add Post
            </button>
            
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">No posts scheduled for this day</p>
              <button
                onClick={() => setShowForm(true)}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
              >
                Create your first post
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map(post => (
                <div key={post.id} className="relative">
                  <PostCard post={post} onCopy={handleCopy} />
                  <button
                    onClick={() => handleDeletePost(post.id)}
                    className="absolute top-2 right-2 p-1 bg-red-100 hover:bg-red-200 text-red-600 rounded text-xs"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Copy Feedback */}
        {copyFeedback && (
          <div className="absolute bottom-4 right-4 bg-green-500 text-white px-3 py-1 rounded text-sm">
            {copyFeedback}
          </div>
        )}
      </div>

      {/* Post Form Modal */}
      {showForm && (
        <PostForm
          date={date}
          onClose={() => setShowForm(false)}
          onSave={handlePostCreated}
        />
      )}
    </div>
  );
};

export default PostModal;