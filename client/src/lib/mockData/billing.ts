// @/lib/mockData/billing.ts

export const subscriptionPlans = [
  {
    id: "plan_basic",
    name: "Basic",
    price: "$29/mo",
    features: [
      "5 Team Members",
      "10 Projects",
      "100 GB Storage",
      "Basic Reporting",
      "Email Support",
    ],
    cta: "Downgrade",
  },
  {
    id: "plan_pro",
    name: "Pro",
    price: "$79/mo",
    features: [
      "25 Team Members",
      "Unlimited Projects",
      "1 TB Storage",
      "Advanced Reporting & Analytics",
      "Priority Email & Chat Support",
      "API Access",
    ],
    cta: "Upgrade to Pro",
  },
  {
    id: "plan_enterprise",
    name: "Enterprise",
    price: "Custom",
    features: [
      "Unlimited Team Members",
      "Unlimited Projects",
      "Unlimited Storage",
      "Dedicated Account Manager",
      "24/7 Phone Support",
      "Custom Integrations & SSO",
    ],
    cta: "Contact Sales",
  },
];

export const currentSubscription = {
  planId: "plan_pro",
  status: "Active",
  nextBillingDate: "2024-11-01",
  price: 79,
  teamMembers: {
    used: 18,
    limit: 25,
  },
  projects: {
    used: 42,
    limit: "Unlimited",
  },
  storage: {
    used: "312 GB",
    limit: "1 TB",
  },
};

export const paymentMethod = {
  type: "Visa",
  last4: "4242",
  expiry: "12/26",
};

export const invoiceHistory = [
  {
    id: "INV-2024-001",
    date: "2024-10-01",
    amount: 79.0,
    status: "Paid",
    url: "/invoices/INV-2024-001.pdf",
  },
  {
    id: "INV-2024-002",
    date: "2024-09-01",
    amount: 79.0,
    status: "Paid",
    url: "/invoices/INV-2024-002.pdf",
  },
  {
    id: "INV-2024-003",
    date: "2024-08-01",
    amount: 79.0,
    status: "Paid",
    url: "/invoices/INV-2024-003.pdf",
  },
  {
    id: "INV-2024-004",
    date: "2024-07-01",
    amount: 49.0,
    status: "Paid",
    url: "/invoices/INV-2024-004.pdf",
  },
  {
    id: "INV-2024-005",
    date: "2024-06-01",
    amount: 49.0,
    status: "Paid",
    url: "/invoices/INV-2024-005.pdf",
  },
];