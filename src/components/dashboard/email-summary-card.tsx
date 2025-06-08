'use client';

import type { EmailSummary } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { MessageSquare, Bot, CheckCircle, Send, AlertTriangle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { sendWhatsAppMessage } from '@/ai/flows/send-whatsapp-message-flow'; // Import the new flow
import { useState } from 'react';

interface EmailSummaryCardProps {
  email: EmailSummary;
}

export default function EmailSummaryCard({ email }: EmailSummaryCardProps) {
  const { toast } = useToast();
  const IconComponent = email.icon;
  const [isSending, setIsSending] = useState(false);

  const handleSendToWhatsApp = async () => {
    setIsSending(true);
    // In a real app, retrieve the saved WhatsApp number for the user.
    // For this prototype, we'll use a placeholder.
    const userWhatsAppNumber = '+12345678900'; // Placeholder

    if (!userWhatsAppNumber) {
      toast({
        title: 'WhatsApp Number Missing',
        description: 'Please set your WhatsApp number in Account Settings.',
        variant: 'destructive',
        action: <AlertTriangle className="text-yellow-500" />,
      });
      setIsSending(false);
      return;
    }

    const messageToSend = `Summary for "${email.subject}":\n${email.summaryText}${email.suggestedReplyText ? `\n\nSuggested Reply: ${email.suggestedReplyText}` : ''}`;

    try {
      const result = await sendWhatsAppMessage({
        recipientPhoneNumber: userWhatsAppNumber,
        messageContent: messageToSend,
      });

      if (result.success) {
        toast({
          title: 'Sent to WhatsApp!',
          description: `Summary for "${email.subject}" sent. (ID: ${result.messageId})`,
          action: <CheckCircle className="text-green-500" />,
        });
      } else {
        toast({
          title: 'Failed to Send',
          description: result.error || 'Could not send message to WhatsApp.',
          variant: 'destructive',
          action: <AlertTriangle className="text-red-500" />,
        });
      }
    } catch (error) {
      console.error('Error sending to WhatsApp:', error);
      toast({
        title: 'Error',
        description: 'An unexpected error occurred while sending to WhatsApp.',
        variant: 'destructive',
        action: <AlertTriangle className="text-red-500" />,
      });
    } finally {
      setIsSending(false);
    }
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
        <Button 
          onClick={handleSendToWhatsApp} 
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
          disabled={isSending}
        >
          {isSending ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Sending...
            </>
          ) : (
            <>
              <Send className="mr-2 h-4 w-4" />
              Send to WhatsApp
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
