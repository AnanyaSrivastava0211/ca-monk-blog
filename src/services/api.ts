import axios from 'axios';
import type { Blog, CreateBlogRequest } from '@/types/blog';

const API_BASE_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const blogApi = {
  getAllBlogs: async (): Promise<Blog[]> => {
    const response = await api.get('/blogs');
    return response.data;
  },

  getBlogById: async (id: number): Promise<Blog> => {
    const response = await api.get(`/blogs/${id}`);
    return response.data;
  },

  createBlog: async (blog: CreateBlogRequest): Promise<Blog> => {
    const response = await api.post('/blogs', {
      ...blog,
      id: Date.now(),
      date: new Date().toISOString(),
    });
    return response.data;
  },
};
