import { useState } from 'react';
import { BlogList } from '@/components/BlogList';
import { BlogDetail, BlogDetailSkeleton } from '@/components/BlogDetail';
import { CreateBlogForm } from '@/components/CreateBlogForm';
import { useBlog } from '@/hooks/useBlogs';
import { Button } from '@/components/ui/button';
import { PenTool, ArrowLeft, Home, FileText } from 'lucide-react';

function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const { data: selectedBlog, isLoading: blogLoading } = useBlog(selectedBlogId ?? 0);

  const handleBlogSelect = (id: number) => {
    setSelectedBlogId(id);
    setShowCreateForm(false);
  };

  const handleBackToList = () => {
    setSelectedBlogId(null);
  };

  const handleCreateNew = () => {
    setShowCreateForm(true);
    setSelectedBlogId(null);
  };

  const handleCreateSuccess = () => {
    setShowCreateForm(false);
  };

  const handleCreateCancel = () => {
    setShowCreateForm(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">CA</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">MONK</h1>
                  <p className="text-sm text-gray-600">CA Monk Blog</p>
                  <p className="text-xs text-gray-500">Stay updated with latest trends in finance, accounting, and career growth.</p>
                </div>
              </div>
              
              <nav className="hidden lg:flex items-center gap-8">
                <button className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
                  Tests
                </button>
                <button className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
                  Practice
                </button>
                <button className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
                  Events
                </button>
                <button className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
                  Job Board
                </button>
                <button className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
                  Points
                </button>
                </nav>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Blog List */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <BlogList onBlogSelect={handleBlogSelect} />
            </div>
          </div>

          {/* Right Panel - Blog Detail or Create Form */}
          <div className="lg:col-span-2">
            {showCreateForm ? (
              <CreateBlogForm 
                onSuccess={handleCreateSuccess} 
                onCancel={handleCreateCancel}
              />
            ) : selectedBlogId ? (
              blogLoading ? (
                <BlogDetailSkeleton />
              ) : selectedBlog ? (
                <BlogDetail 
                  blog={selectedBlog} 
                  onBack={handleBackToList}
                />
              ) : (
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Blog Post Not Found
                  </h3>
                  <p className="text-gray-600 mb-6">
                    The blog post you're looking for doesn't exist.
                  </p>
                  <Button 
                    onClick={handleBackToList} 
                    variant="outline"
                    className="border-gray-300 text-gray-700 hover:bg-gray-50"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to List
                  </Button>
                </div>
              )
            ) : (
              <div className="text-center py-12">
                <div className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Welcome to CA Monk Blog
                </h2>
                <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
                  Discover amazing stories and insights from our community. Select a blog post from the left to start reading, or create your own masterpiece.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    onClick={handleCreateNew} 
                    size="lg"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-medium"
                  >
                    <PenTool className="w-5 h-5 mr-2" />
                    Create Your First Post
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="border-gray-300 text-gray-700 hover:bg-gray-50"
                  >
                    <Home className="w-5 h-5 mr-2" />
                    Browse Posts
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50 mt-16">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Left Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">CA</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">MONK</h3>
                  <p className="text-sm text-gray-600">CA Monk Blog</p>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                Empowering finance professionals with knowledge, practice, and career opportunities.
              </p>
            </div>

            {/* Middle Section */}
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 mb-4">RESOURCES</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Blog</a>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Webinars</a>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Case Studies</a>
                </div>
              </div>
              
              <div className="space-y-3 pt-4">
                <h4 className="font-semibold text-gray-900 mb-4">PLATFORM</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Job Board</a>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                    <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Practice Tests</a>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                    <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Mentorship</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section */}
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 mb-4">CONNECT</h4>
              <div className="flex gap-3">
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
            <p>&copy; 2026 CA Monk Blog. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
