"use client"
import React, { useState } from 'react';
import ArticleGrid from '@/components/ArticleGrid';
import { ApiArticleProps } from '@/app/helper/types';
import { useQuery } from '@tanstack/react-query';
import { ApiFn } from '@/app/helper/apiFn';
import ArticleSkeleton from './ArticleSkeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import {
  Combobox,
  ComboboxChip,
  ComboboxValue,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxChips,
  ComboboxChipsInput,
} from "@/components/ui/combobox"

type FilterState = {
  language: string
  country: string
  categories: string[]
  author?: string
}

const NewsDashboard = () => {
  const [filters, setFilters] = useState<FilterState>({
    language: 'bn',
    country: 'bd', // Defaulting to BD
    categories: [],
    author: ''
  });

  // ✅ Helper to build the dynamic NewsData URL
  const buildUrl = (f: FilterState) => {
    const params = new URLSearchParams();
    params.append("apikey", "pub_17f4a53947b84ea49a92e8f3345c0186");
    params.append("image", "1");
    
    // Applying "AND" logic by adding these if they exist
    if (f.language) params.append("language", f.language);
    if (f.country) params.append("country", f.country);
    
    if (f.categories.length > 0) {
      params.append("category", f.categories.join(","));
    }

    // Note: NewsData API uses 'q' or specific fields for author search usually
    if (f.author) params.append("q", f.author); 

    return `https://newsdata.io/api/1/latest?${params.toString()}`;
  }

  
  const { data, isLoading, isError } = useQuery({
    queryKey: ['articles', filters], 
    queryFn: () => ApiFn<ApiArticleProps>(buildUrl(filters)),
    enabled: !!filters.language, // Only fetch if we have a language
  });

  const categoryOptions = ["business", "crime", "domestic", "education", "entertainment"];
  const countryOptions = [
    { label: "Bangladesh", value: "bd" },
    { label: "India", value: "in" },
    { label: "USA", value: "us" },
    { label: "UK", value: "gb" },
    { label: "Pakistan", value: "pk" }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50/50 p-6">
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-4 mb-10 bg-white p-4 rounded-xl shadow-sm border">
        
        {/* Author Search */}
      

        {/* Language Select */}
        <Select value={filters.language} onValueChange={(v) => setFilters({...filters, language: v})}>
          <SelectTrigger className="w-[150px]"><SelectValue placeholder="Language" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="bn">Bangla</SelectItem>
            <SelectItem value="hi">Hindi</SelectItem>
          </SelectContent>
        </Select>

        {/* ✅ NEW: Country Select */}
        <Select value={filters.country} onValueChange={(v) => setFilters({...filters, country: v})}>
          <SelectTrigger className="w-[150px]"><SelectValue placeholder="Country" /></SelectTrigger>
          <SelectContent>
            {countryOptions.map(opt => (
              <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Categories Multi-select */}
        <div className="flex-1 min-w-[300px]">
          <Combobox
            items={categoryOptions}
            multiple
            value={filters.categories}
            onValueChange={(value: string[]) => setFilters({ ...filters, categories: value })}
          >
            <ComboboxChips>
              <ComboboxValue>
                {filters.categories.map((item) => (
                  <ComboboxChip key={item}>{item}</ComboboxChip>
                ))}
              </ComboboxValue>
              <ComboboxChipsInput placeholder="Filter Categories..." />
            </ComboboxChips>
            <ComboboxContent>
              <ComboboxEmpty>No category found.</ComboboxEmpty>
              <ComboboxList>
                {(item) => (
                  <ComboboxItem key={item} value={item}>{item}</ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </div>
      </div>

      {/* Main Content Area */}
      <main>
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <ArticleSkeleton key={i} />)}
          </div>
        )}

        {isError && (
          <div className="flex flex-col items-center justify-center min-h-[400px] text-center border-2 border-dashed rounded-xl">
            <p className="text-xl font-semibold text-destructive">Error loading articles</p>
            <p className="text-sm text-muted-foreground mt-2">Check your API key or connection.</p>
          </div>
        )}

        {!isLoading && !isError && (
          <ArticleGrid article={data?.results || []} />
        )}
      </main>
    </div>
  );
};

export default NewsDashboard;