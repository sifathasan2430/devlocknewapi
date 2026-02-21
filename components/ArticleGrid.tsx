import React from 'react';
import { ExternalLink, Calendar, User, Globe } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Article } from '@/app/helper/types';
import Link from 'next/link';

interface ArticleGridProps {
  article: Article[];
 
}

const ArticleGrid = ({ article }: ArticleGridProps) => {
  
 

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {article && article.map((article) => (
        <Card key={article.article_id} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="space-y-1">
            <div className="flex justify-between items-start mb-2">
              <Badge variant="secondary" className="capitalize text-[10px]">
                {article.source_id.replace('_', ' ')}
              </Badge>
              <div className="flex items-center text-muted-foreground text-[12px]">
                <Calendar className="mr-1 h-3 w-3" />
                {new Date(article.pubDate).toLocaleDateString()}
              </div>
            </div>
            <CardTitle className="text-lg line-clamp-2 leading-tight">
              {article.title}
            </CardTitle>
          </CardHeader>

          <CardContent className="flex-1">
            <div className="flex items-center text-sm text-muted-foreground mb-3">
              <User className="mr-1 h-3 w-3" />
              <span className="truncate">
                {article.creator && article.creator.length > 0 
                  ? article.creator.join(', ') 
                  : 'Anonymous'}
              </span>
            </div>
            <p className="text-sm text-gray-600 line-clamp-3">
              {article.description || "No description available for this article."}
            </p>
          </CardContent>

          <CardFooter className="pt-4 border-t flex flex-col gap-3">
            <div className="flex flex-wrap gap-1 w-full">
              {article.category.map((cat) => (
                <Badge key={cat} variant="outline" className="text-[10px] bg-blue-50/50">
                  {cat}
                </Badge>
              ))}
            </div>
            <Button variant="default" className="w-full group" asChild>
            
              <Link href={article.link}>Read Full Article</Link>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};

// Loading Skeleton Component


export default ArticleGrid;