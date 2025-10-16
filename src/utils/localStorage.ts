import type { Post } from '../types';

const POSTS_STORAGE_KEY = 'content-calendar-posts';

export const savePosts = (posts: Post[]): void => {
  try {
    const serializedPosts = posts.map(post => ({
      ...post,
      scheduledDate: post.scheduledDate.toISOString(),
      createdAt: post.createdAt.toISOString(),
      updatedAt: post.updatedAt.toISOString(),
    }));
    localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(serializedPosts));
  } catch (error) {
    console.error('Failed to save posts:', error);
  }
};

export const loadPosts = (): Post[] => {
  try {
    const serializedPosts = localStorage.getItem(POSTS_STORAGE_KEY);
    if (!serializedPosts) return [];
    
    const posts = JSON.parse(serializedPosts);
    return posts.map((post: any) => ({
      ...post,
      scheduledDate: new Date(post.scheduledDate),
      createdAt: new Date(post.createdAt),
      updatedAt: new Date(post.updatedAt),
    }));
  } catch (error) {
    console.error('Failed to load posts:', error);
    return [];
  }
};

export const addPost = (post: Post): void => {
  const posts = loadPosts();
  posts.push(post);
  savePosts(posts);
};

export const updatePost = (updatedPost: Post): void => {
  const posts = loadPosts();
  const index = posts.findIndex(post => post.id === updatedPost.id);
  if (index !== -1) {
    posts[index] = updatedPost;
    savePosts(posts);
  }
};

export const deletePost = (postId: string): void => {
  const posts = loadPosts();
  const filteredPosts = posts.filter(post => post.id !== postId);
  savePosts(filteredPosts);
};