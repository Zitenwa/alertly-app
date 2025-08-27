import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Mail, Zap, MessageSquare, Briefcase, BellRing, Smartphone } from 'lucide-react';
import AlertlyLogo from '@/components/icons/alertly-logo'; // Updated to use the image logo

// Placeholder data URI for an AI-generated hero image (e.g., a 600x400 blue rectangle with "Hero")
// A real generated image would be more contextually relevant to Alertly.
const aiGeneratedHeroImageDataUri =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgNjAwIDQwMCI+PHJlY3Qgd2lkdGg9IjYwMCIgaGVpZ2h0PSI0MDAiIGZpbGw9IiM0MThFRkYiLz48dGV4dCB4PSIyNTAiIHlPSIyMTAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSI0MCIgZmlsbD0id2hpdGUiPkhlcm88L3RleHQ+PC9zdmc+';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b">
        <Link href="#" className="flex items-center justify-center" prefetch={false}>
          <AlertlyLogo className="h-7 w-auto" /> {/* Using the new image-based logo component */}
          <span className="sr-only">Alertly</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link
            href="#features"
            className="text-sm font-medium hover:underline underline-offset-4 text-foreground"
            prefetch={false}
          >
            Features
          </Link>
          <Link
            href="#pricing"
            className="text-sm font-medium hover:underline underline-offset-4 text-foreground"
            prefetch={false}
          >
            Pricing
          </Link>
           <Link href="/dashboard" passHref>
             <Button variant="outline" size="sm">Dashboard</Button>
          </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                   <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                    Take Control of Your Finances
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Alertly categorizes your transactions, provides spending summaries, and sends proactive alerts to your WhatsApp, helping you stay on top of your money.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link href="/dashboard" passHref>
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      Connect Your Accounts & Get Started
                      <Mail className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </div>
              </div>
               <img
                src={aiGeneratedHeroImageDataUri} // Using the new AI-generated placeholder hero image
                width="600"
                height="400"
                alt="Alertly Hero"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
                data-ai-hint="financial dashboard"
              />
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-muted-foreground">Key Features</div>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Your Financial Co-Pilot</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Alertly provides powerful features to help you manage your finances intelligently and effortlessly.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              <div className="grid gap-1 p-6 rounded-lg border bg-card shadow-sm">
                <Briefcase className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold font-headline">Smart Categorization</h3>
                <p className="text-sm text-muted-foreground">
                  Automatically organizes transactions into clear categories like income, bills, and purchases. Get daily or weekly spending summaries.
                </p>
              </div>
              <div className="grid gap-1 p-6 rounded-lg border bg-card shadow-sm">
                <BellRing className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold font-headline">Proactive Alerts</h3>
                <p className="text-sm text-muted-foreground">
                  Receive warnings for low balances, unusual activity, and high spending trends. Get savings tips and discounts via Giddy Deals.
                </p>
              </div>
              <div className="grid gap-1 p-6 rounded-lg border bg-card shadow-sm">
                <Smartphone className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold font-headline">Multi-Channel Access</h3>
                <p className="text-sm text-muted-foreground">
                  Get updates delivered seamlessly across WhatsApp, SMS, and periodic email digests. Stay informed on your favorite platform.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        <section id="pricing" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl/tight">
                Simple Pricing for Peace of Mind
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Choose a plan that works for you. Get started for free.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              {/* Placeholder for pricing tiers */}
              <div className="p-6 rounded-lg border bg-card shadow-sm">
                <h3 className="text-2xl font-bold font-headline">Free Tier</h3>
                <p className="text-muted-foreground">Up to 10 summaries per month.</p>
                <Button className="mt-4 w-full bg-primary hover:bg-primary/90 text-primary-foreground">Sign Up Free</Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} Alertly. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4 text-muted-foreground" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4 text-muted-foreground" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}

// Removed BellLogo SVG definition as it's no longer used here.
// The AlertlyLogo component handles the logo display.
