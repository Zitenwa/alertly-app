
'use client';

import { useEffect, useState } from 'react';
import EmailSummaryCard from '@/components/dashboard/email-summary-card';
import { mockEmailSummaries } from '@/lib/mock-data';
import type { EmailSummary } from '@/types';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, Filter } from 'lucide-react';

const mockUser = { 
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
};

export default function DashboardPage() {
  const [summaries, setSummaries] = useState<EmailSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      setSummaries(mockEmailSummaries);
      setIsLoading(false);
    }, 1000);
  }, []);

  const filteredSummaries = summaries
    .filter(summary => 
      summary.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      summary.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
      summary.summaryText.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(summary => 
      filterCategory === 'all' || summary.category === filterCategory
    );

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold font-headline text-foreground">{mockUser.name}'s Email Summaries</h1>
        <p className="text-xl text-muted-foreground">Welcome back, {mockUser.name}!</p> 
      </div>
      
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search summaries..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <Filter className="h-4 w-4 mr-2 text-muted-foreground" />
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="bank">Bank</SelectItem>
              <SelectItem value="job">Job</SelectItem>
              <SelectItem value="delivery">Delivery</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, index) => (
            <CardSkeleton key={index} />
          ))}
        </div>
      ) : filteredSummaries.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSummaries.map((email) => (
            <EmailSummaryCard key={email.id} email={email} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-lg text-muted-foreground">No summaries match your criteria.</p>
          {searchTerm && <p className="text-sm text-muted-foreground">Try adjusting your search or filter.</p>}
        </div>
      )}
    </div>
  );
}

function CardSkeleton() {
  return (
    <div className="flex flex-col space-y-3 p-4 border rounded-lg bg-card shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Skeleton className="h-7 w-7 rounded-full" />
          <div className="space-y-1">
            <Skeleton className="h-4 w-[150px]" />
            <Skeleton className="h-3 w-[100px]" />
          </div>
        </div>
        <Skeleton className="h-5 w-[50px] rounded-full" />
      </div>
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <Skeleton className="h-4 w-3/4" />
      <div className="pt-2">
        <Skeleton className="h-10 w-full rounded-md" />
      </div>
    </div>
  );
}
