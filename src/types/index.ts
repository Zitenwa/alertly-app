import type { LucideIcon } from 'lucide-react';

export type EmailCategory = 'bank' | 'job' | 'delivery' | 'other';

export interface EmailSummary {
  id: string;
  category: EmailCategory;
  icon?: LucideIcon; // Optional, can be derived or passed
  sender: string;
  subject: string;
  summaryText: string;
  suggestedReplyText?: string;
  timestamp: string; // Or Date object
  isRead?: boolean;
}
