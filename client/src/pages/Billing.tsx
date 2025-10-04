// @/pages/Billing.tsx
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  currentSubscription,
  paymentMethod,
  subscriptionPlans,
} from "@/lib/mockData/billing";
import { Link } from "wouter";
import { CreditCard, ExternalLink, Users, Folder, Database } from "lucide-react";

export default function Billing() {
  const plan = subscriptionPlans.find(
    (p) => p.id === currentSubscription.planId
  );

  return (
    <div className="space-y-6 p-4 md:p-8">
      <h1 className="text-3xl font-bold tracking-tight">Billing & Subscriptions</h1>
      <p className="text-muted-foreground">
        Manage your subscription, view payment history, and upgrade your plan.
      </p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Current Plan Card */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Current Plan</CardTitle>
            <CardDescription>
              You are currently on the <strong>{plan?.name}</strong> plan.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-baseline space-x-2">
              <span className="text-4xl font-bold">{plan?.price}</span>
              <span className="text-muted-foreground">Next bill on {currentSubscription.nextBillingDate}</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your plan renews automatically. You can upgrade or cancel anytime.
            </p>
            <div className="flex space-x-2">
              <Button asChild>
                <Link href="/settings/billing/upgrade">Upgrade Plan</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/settings/billing/history">View History</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Payment Method Card */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Method</CardTitle>
            <CardDescription>Your primary payment method.</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center space-x-4">
            <CreditCard className="h-10 w-10 text-muted-foreground" />
            <div>
              <p className="font-semibold">{paymentMethod.type} ending in {paymentMethod.last4}</p>
              <p className="text-sm text-muted-foreground">Expires {paymentMethod.expiry}</p>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" size="sm">Update Method</Button>
          </CardFooter>
        </Card>
      </div>

      {/* Usage Metrics Card */}
      <Card>
        <CardHeader>
          <CardTitle>Plan Usage</CardTitle>
          <CardDescription>
            Your usage statistics for the current billing period.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Team Members Usage */}
          <div className="grid gap-2">
            <div className="flex justify-between font-medium">
              <div className="flex items-center">
                <Users className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>Team Members</span>
              </div>
              <span>{currentSubscription.teamMembers.used} / {currentSubscription.teamMembers.limit}</span>
            </div>
            <Progress value={(currentSubscription.teamMembers.used / (currentSubscription.teamMembers.limit as number)) * 100} />
          </div>

          <Separator />

          {/* Projects Usage */}
          <div className="grid gap-2">
            <div className="flex justify-between font-medium">
              <div className="flex items-center">
                <Folder className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>Projects</span>
              </div>
              <span>{currentSubscription.projects.used} / {currentSubscription.projects.limit}</span>
            </div>
             {/* No progress bar for unlimited */}
          </div>

          <Separator />

          {/* Storage Usage */}
          <div className="grid gap-2">
            <div className="flex justify-between font-medium">
              <div className="flex items-center">
                <Database className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>Storage</span>
              </div>
              <span>{currentSubscription.storage.used} / {currentSubscription.storage.limit}</span>
            </div>
            <Progress value={31.2} /> {/* Assuming 312GB of 1TB is 31.2% */}
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
           <Button variant="link" asChild>
              <a href="#">Learn more about usage limits <ExternalLink className="ml-2 h-4 w-4" /></a>
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}