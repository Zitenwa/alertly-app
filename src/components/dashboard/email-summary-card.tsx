'use client';

import type { EmailSummary } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { MessageSquare, Bot, CheckCircle, Send } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface EmailSummaryCardProps {
  email: EmailSummary;
}

export default function EmailSummaryCard({ email }: EmailSummaryCardProps) {
  const { toast } = useToast();
  const IconComponent = email.icon;

  const handleSendToWhatsApp = () => {
    toast({
      title: 'Sent to WhatsApp!',
      description: `Summary for "${email.subject}" sent.`,
      action: <CheckCircle className="text-green-500" />,
    });
  };

  return (
    <Card className="flex flex-col h-full shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            {IconComponent && <IconComponent className="h-7 w-7 text-primary" />}
            <div>
              <CardTitle className="text-lg font-headline leading-tight">{email.subject}</CardTitle>
              <CardDescription className="text-xs text-muted-foreground">
                From: {email.sender} &bull; {formatDistanceToNow(new Date(email.timestamp), { addSuffix: true })}
              </CardDescription>
            </div>
          </div>
          <Badge variant={email.isRead ? 'outline' : 'default'} className={email.isRead ? "border-primary text-primary" : "bg-accent text-accent-foreground"}>
            {email.isRead ? 'Read' : 'Unread'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-3 text-sm">
        <p className="text-foreground leading-relaxed line-clamp-4">{email.summaryText}</p>
        {email.suggestedReplyText && (
          <>
            <Separator />
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-medium text-primary">
                <Bot className="h-4 w-4" />
                <span>Suggested Reply:</span>
              </div>
              <p className="text-muted-foreground italic bg-secondary/50 p-2 rounded-md text-xs">
                {email.suggestedReplyText}
              </p>
            </div>
          </>
        )}
      </CardContent>
      <CardFooter className="pt-4">
        <Button onClick={handleSendToWhatsApp} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
          <Send className="mr-2 h-4 w-4" />
          Send to WhatsApp
        </Button>
      </CardFooter>
    </Card>
  );
}
