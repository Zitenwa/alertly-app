'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Mail, Phone, Save, Link as LinkIcon, LogOut } from 'lucide-react';
import { useState } from 'react';

const mockUser = { // Using the same mock user as in AppLayout for consistency
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
};

export default function AccountPage() {
  const { toast } = useToast();
  const [isGmailConnected, setIsGmailConnected] = useState(true); // Mock state
  const [whatsappNumber, setWhatsappNumber] = useState('');

  const handleGmailConnect = () => {
    setIsGmailConnected(true);
    toast({
      title: 'Gmail Connected',
      description: 'Successfully connected to your Gmail account.',
    });
  };

  const handleGmailDisconnect = () => {
    setIsGmailConnected(false);
    toast({
      title: 'Gmail Disconnected',
      description: 'Successfully disconnected from your Gmail account.',
      variant: 'destructive',
    });
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Settings Saved',
      description: `WhatsApp number ${whatsappNumber ? 'updated to ' + whatsappNumber : 'cleared'}.`,
    });
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <header>
        <h1 className="text-3xl font-bold font-headline text-foreground">{mockUser.name}'s Account</h1>
        <p className="text-muted-foreground">Manage your connected services and preferences.</p>
      </header>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <Mail className="h-6 w-6 text-primary" />
            Gmail Integration
          </CardTitle>
          <CardDescription>Connect or disconnect your Gmail account to sync emails.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isGmailConnected ? (
            <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-md">
              <div>
                <p className="font-medium text-foreground">Connected as: {mockUser.email}</p>
                <p className="text-sm text-green-600">Actively syncing emails.</p>
              </div>
              <Button variant="destructive" onClick={handleGmailDisconnect}>
                <LogOut className="mr-2 h-4 w-4" />
                Disconnect
              </Button>
            </div>
          ) : (
            <div className="flex flex-col items-start gap-3 p-4 border border-dashed rounded-md">
              <p className="text-muted-foreground">Your Gmail account is not connected.</p>
              <Button onClick={handleGmailConnect} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <LinkIcon className="mr-2 h-4 w-4" />
                Connect Gmail
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Separator />

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <Phone className="h-6 w-6 text-primary" />
            WhatsApp Configuration
          </CardTitle>
          <CardDescription>Enter your WhatsApp number to receive email summaries and replies.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveSettings} className="space-y-4">
            <div>
              <Label htmlFor="whatsappNumber" className="text-foreground">WhatsApp Number</Label>
              <Input
                id="whatsappNumber"
                type="tel"
                placeholder="+12345678900"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                className="mt-1"
              />
              <p className="text-xs text-muted-foreground mt-1">Include country code (e.g., +1 for USA).</p>
            </div>
            <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Save className="mr-2 h-4 w-4" />
              Save WhatsApp Settings
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
