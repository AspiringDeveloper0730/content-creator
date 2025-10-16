import React from 'react';
import type { Post, Platform } from '../types';

interface PostCardProps {
  post: Post;
  compact?: boolean;
  onCopy?: (content: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, compact = false, onCopy }) => {
  const getPlatformColor = (platform: Platform) => {
    switch (platform) {
      case 'twitter':
        return 'bg-blue-100 text-blue-800';
      case 'youtube':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPlatformIcon = (platform: Platform) => {
    switch (platform) {
      case 'twitter':
        return '𝕏';
      case 'youtube':
        return '▶';
      default:
        return '📝';
    }
  };

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(post.content);
    onCopy?.(post.content);
  };

  if (compact) {
    return (
      <div className={`p-2 rounded text-xs ${getPlatformColor(post.platform)}`}>
        <div className="flex items-center justify-between">
          <span className="font-medium truncate">{post.title}</span>
          <span className="ml-1">{getPlatformIcon(post.platform)}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-3 shadow-sm">
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-gray-900 flex-1">{post.title}</h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ml-2 ${getPlatformColor(post.platform)}`}>
          {getPlatformIcon(post.platform)} {post.platform}
        </span>
      </div>
      
      <p className="text-gray-700 text-sm mb-3 line-clamp-3">{post.content}</p>
      
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">
          {post.scheduledDate.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          })}
        </span>
        
        <button
          onClick={handleCopy}
          className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs rounded transition-colors"
        >
          Copy
        </button>
      </div>
    </div>
  );
};

export default PostCard;