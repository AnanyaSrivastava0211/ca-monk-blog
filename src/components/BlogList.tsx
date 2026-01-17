import { useBlogs } from '@/hooks/useBlogs';
import { BlogCard, BlogCardSkeleton } from '@/components/BlogCard';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { FileText, RefreshCw, Search, Filter } from 'lucide-react';

export function BlogList({ onBlogSelect }: { onBlogSelect: (id: number) => void }) {
  const { data: blogs, isLoading, error, refetch } = useBlogs();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-gray-600" />
            <h2 className="text-xl font-bold text-gray-900">Latest Articles</h2>
          </div>
        </div>
        
        <div className="space-y-4">
          {[...Array(5)].map((_, index) => (
            <BlogCardSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-gray-600" />
            <h2 className="text-xl font-bold text-gray-900">Latest Articles</h2>
          </div>
        </div>
        
        <Alert variant="destructive" className="border-red-200 bg-red-50">
          <AlertDescription className="text-red-800">
            Failed to load blog posts. Please check your connection and try again.
          </AlertDescription>
        </Alert>
        
        <div className="flex gap-3">
          <Button 
            onClick={() => refetch()} 
            variant="outline"
            className="flex-1 border-red-200 hover:border-red-300 text-red-600 hover:text-red-700"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

  if (!blogs || blogs.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-gray-600" />
            <h2 className="text-xl font-bold text-gray-900">Latest Articles</h2>
          </div>
        </div>
        
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No Blog Posts Found
          </h3>
          <p className="text-gray-600 mb-6">
            Start your blogging journey by creating your first post!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FileText className="w-5 h-5 text-gray-600" />
          <h2 className="text-xl font-bold text-gray-900">Latest Articles</h2>
        </div>
        
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
            <Search className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>
      
      <div className="space-y-4">
        {blogs.map((blog, index) => (
          <div 
            key={blog.id}
            className="animate-in fade-in-50 slide-in-from-bottom-5 duration-300"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <BlogCard
              blog={blog}
              onClick={() => onBlogSelect(blog.id)}
            />
          </div>
        ))}
      </div>
      
      {blogs.length > 0 && (
        <div className="text-center py-4">
          <p className="text-sm text-gray-500">
            You've reached the end of the blog list
          </p>
        </div>
      )}
    </div>
  );
}
