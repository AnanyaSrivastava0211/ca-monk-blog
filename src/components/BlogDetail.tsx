import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { Blog } from '@/types/blog';
import { Tag, ArrowLeft, Share2 } from 'lucide-react';

interface BlogDetailProps {
  blog: Blog;
  onBack?: () => void;
}

export function BlogDetail({ blog, onBack }: BlogDetailProps) {
  return (
    <div className="space-y-6">
      {onBack && (
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Blog List</span>
        </button>
      )}

      <Card className="border border-gray-200 bg-white">
        <CardHeader className="pb-6">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Tag className="w-5 h-5 text-gray-500" />
            {blog.category.map((cat) => (
              <span
                key={cat}
                className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded"
              >
                {cat}
              </span>
            ))}
          </div>
          
          <CardTitle className="text-3xl font-bold text-gray-900 mb-4">
            The Future of Fintech in 2024
          </CardTitle>
          
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 mb-6">
            <div className="flex items-center gap-2">
              <span className="font-semibold">CATEGORY:</span>
              <span>FINANCE & AI</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">READ TIME:</span>
              <span>5 Mins</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">DATE:</span>
              <span>Oct 24, 2023</span>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-8">
          {blog.coverImage && (
            <div className="w-full h-64 md:h-96 rounded-lg overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-50"></div>
              <img
                src={blog.coverImage}
                alt={blog.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 text-white">
              </div>
            </div>
          )}
          
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">The Future of Fintech in 2024</h3>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2">
                <Share2 className="w-4 h-4 mr-2" />
                Share Article
              </button>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <p className="text-lg text-gray-700 leading-relaxed italic border-l-4 border-blue-500 pl-4">
                "The financial technology sector is undergoing a massive transformation driven by artificial intelligence and blockchain technologies. AI is revolutionizing everything from customer service chatbots to sophisticated trading algorithms, while blockchain is providing unprecedented security and transparency in financial transactions."
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="text-gray-700 leading-relaxed space-y-4">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Written By Arjun Mehta</h4>
                
                <p className="text-base leading-relaxed">
                  The financial technology sector is undergoing a massive transformation driven by artificial intelligence and blockchain technologies. AI is revolutionizing everything from customer service chatbots to sophisticated trading algorithms, while blockchain is providing unprecedented security and transparency in financial transactions. These technologies are not just buzzwords; they are fundamentally changing how we think about money, banking, and financial services.
                </p>
                
                <p className="text-base leading-relaxed">
                  In this article, we'll explore the key trends shaping the future of fintech and what they mean for consumers and businesses alike. From mobile banking apps to cryptocurrency platforms, from robo-advisors to peer-to-peer lending, the fintech landscape is evolving at an unprecedented pace.
                </p>
                
                <h5 className="text-lg font-semibold text-gray-900 mt-6 mb-3">Key Trends to Watch</h5>
                
                <p className="text-base leading-relaxed">
                  One of the most significant trends we're seeing is the convergence of AI and blockchain. Smart contracts are becoming more sophisticated, enabling complex financial instruments to be executed automatically when certain conditions are met. This not only reduces the need for intermediaries but also increases transparency and reduces costs.
                </p>
                
                <p className="text-base leading-relaxed">
                  Another major trend is the rise of embedded finance. Financial services are no longer standalone apps but are being integrated directly into everyday platforms and services. This seamless integration is making financial management more intuitive and accessible for the average consumer.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function BlogDetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-8 w-32 bg-gray-200 rounded animate-pulse" />
      
      <Card className="border border-gray-200 bg-white">
        <CardHeader className="pb-6">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Skeleton className="h-5 w-5" />
            <Skeleton className="h-7 w-20 rounded" />
            <Skeleton className="h-7 w-24 rounded" />
          </div>
          
          <div className="space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-10 w-1/2" />
          </div>
          
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-16" />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-4 w-12" />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-4 w-20" />
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-8">
          <Skeleton className="w-full h-64 md:h-96 rounded-lg" />
          
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-10 w-32" />
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <Skeleton className="h-6 w-full mb-2" />
              <Skeleton className="h-6 w-4/5" />
            </div>
            
            <div className="space-y-4">
              <Skeleton className="h-6 w-32 mb-4" />
              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
              <div className="space-y-3">
                <Skeleton className="h-5 w-24 mb-3" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
