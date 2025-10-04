// @/pages/BillingUpgrade.tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { subscriptionPlans, currentSubscription } from "@/lib/mockData/billing";
import { Check, ChevronLeft, Star } from "lucide-react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

export default function BillingUpgrade() {
  const currentPlanId = currentSubscription.planId;

  return (
    <div className="space-y-6 p-4 md:p-8">
      <div>
        <Button variant="outline" size="sm" asChild>
          <Link href="/settings/billing">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Billing
          </Link>
        </Button>
      </div>
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight">Upgrade Your Plan</h1>
        <p className="text-muted-foreground mt-2">
          Choose the plan that best fits your team's needs.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {subscriptionPlans.map((plan) => (
          <Card
            key={plan.id}
            className={cn(
              "flex flex-col",
              plan.id === currentPlanId && "border-primary"
            )}
          >
            {plan.id === currentPlanId && (
              <div className="flex items-center justify-center bg-primary text-primary-foreground py-1 text-sm font-semibold rounded-t-lg">
                <Star className="mr-2 h-4 w-4" />
                Current Plan
              </div>
            )}
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <CardDescription>{plan.price}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-4">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full"
                disabled={plan.id === currentPlanId}
                variant={plan.id === 'plan_pro' ? 'default' : 'outline'}
              >
                {plan.id === currentPlanId ? "Your Current Plan" : plan.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}