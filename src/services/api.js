// TODO: Replace mock implementations with real axios calls in Phase 2.

const mockCategories = [
  { id: 1, category: 'Technology' },
  { id: 2, category: 'Lifestyle' },
  { id: 3, category: 'Education' },
];

const mockPosts = [
  {
    post_id: 1,
    post_title: 'Welcome to Postly',
    post_text:
      '<p>This is a sample blog post to demonstrate the frontend functionality. In Phase 2, this will be connected to the PHP backend.</p><p>Stay tuned for more updates.</p>',
    cover_url: null,
    created_at: new Date().toISOString(),
    likes_count: 5,
    comments_count: 2,
    category_id: 1,
  },
  {
    post_id: 2,
    post_title: 'Getting Started with React',
    post_text:
      '<p>React is a powerful JavaScript library for building user interfaces. Learn how to get started with React and build amazing web applications.</p>',
    cover_url: null,
    created_at: new Date().toISOString(),
    likes_count: 10,
    comments_count: 3,
    category_id: 1,
  },
  {
    post_id: 3,
    post_title: 'Healthy Habits for Remote Workers',
    post_text:
      '<p>Working remotely can be challenging. Here are some habits that will keep you healthy and productive throughout the day.</p>',
    cover_url: null,
    created_at: new Date().toISOString(),
    likes_count: 8,
    comments_count: 1,
    category_id: 2,
  },
  {
    post_id: 4,
    post_title: 'Study Tips for Finals Week',
    post_text:
      '<p>Finals are around the corner. These study tips will help you stay organized and focused.</p>',
    cover_url: null,
    created_at: new Date().toISOString(),
    likes_count: 3,
    comments_count: 0,
    category_id: 3,
  },
];

const mockComments = [
  {
    comment_id: 1,
    comment: 'Great post! Looking forward to more content.',
    username: 'john_doe',
    created_at: new Date().toISOString(),
    post_id: 1,
  },
];

export const apiService = {
  // Get all blog posts
  getPosts: async () => {
    try {
      // TODO: Replace with `await api.get('/api/posts.php')` in Phase 2
      return mockPosts;
    } catch (error) {
      console.error('Error fetching posts:', error);
      throw error;
    }
  },

  // Get a single post by ID
  getPostById: async (id) => {
    try {
      const post = mockPosts.find((item) => String(item.post_id) === String(id));
      if (!post) {
        throw new Error('Post not found');
      }
      return post;
    } catch (error) {
      console.error('Error fetching post:', error);
      throw error;
    }
  },

  // Search posts
  searchPosts: async (searchTerm) => {
    try {
      const normalized = searchTerm.trim().toLowerCase();
      if (!normalized) {
        return mockPosts;
      }
      return mockPosts.filter(
        (post) =>
          post.post_title.toLowerCase().includes(normalized) ||
          post.post_text.toLowerCase().includes(normalized)
      );
    } catch (error) {
      console.error('Error searching posts:', error);
      throw error;
    }
  },

  // Get categories
  getCategories: async () => {
    try {
      return mockCategories;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  },

  // Get comments for a post
  getComments: async (postId) => {
    try {
      return mockComments.filter(
        (comment) => String(comment.post_id) === String(postId)
      );
    } catch (error) {
      console.error('Error fetching comments:', error);
      throw error;
    }
  },

  // Add a comment
  addComment: async (postId, comment) => {
    try {
      mockComments.push({
        comment_id: mockComments.length + 1,
        comment,
        username: 'guest_user',
        created_at: new Date().toISOString(),
        post_id: postId,
      });
      return { success: true };
    } catch (error) {
      console.error('Error adding comment:', error);
      throw error;
    }
  },
};

