"use client";

import React from "react";
import {
  BarChart3,
  LayoutDashboard,
  ShoppingCart,
  Users,
  FileText,
  Palette,
  Zap,
  Shield,
  Code2,
  Layers,
  Sparkles,
  ArrowRight,
  Check,
  Star,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: LayoutDashboard,
    title: "50+ Components",
    description: "Everything you need to build world-class dashboards — from cards and charts to tables and kanban boards.",
  },
  {
    icon: Palette,
    title: "Dark Mode Ready",
    description: "Built with CSS variables for seamless light/dark mode switching. No extra configuration needed.",
  },
  {
    icon: Code2,
    title: "Clean TypeScript",
    description: "Fully typed components with proper interfaces. No any types, no shortcuts — production-grade code.",
  },
  {
    icon: Zap,
    title: "Next.js 15 + React 19",
    description: "Built on the latest stack. Server components where possible, client components where needed.",
  },
  {
    icon: Layers,
    title: "Tailwind CSS 4",
    description: "Styled with the latest Tailwind CSS. Easy to customize, extend, and make your own.",
  },
  {
    icon: Shield,
    title: "Production Ready",
    description: "Accessible, responsive, and performant. Ship to production with confidence.",
  },
];

const previewComponents = [
  {
    title: "Analytics Dashboard",
    description: "Full dashboard with charts, stats cards, and tables",
    icon: BarChart3,
  },
  {
    title: "E-Commerce Panel",
    description: "Orders, products, and customer management",
    icon: ShoppingCart,
  },
  {
    title: "User Management",
    description: "Complete user table with search, filters, and pagination",
    icon: Users,
  },
  {
    title: "Project Board",
    description: "Kanban board with drag-and-drop style cards",
    icon: LayoutDashboard,
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$49",
    description: "Perfect for personal projects",
    features: ["All UI components", "Dashboard templates", "Dark mode support", "6 months updates", "Community support"],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Professional",
    price: "$99",
    description: "For teams and agencies",
    features: [
      "Everything in Starter",
      "10+ dashboard layouts",
      "Kanban & chat widgets",
      "Calendar & user tables",
      "Lifetime updates",
      "Priority support",
      "Figma source files",
    ],
    cta: "Get Professional",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$249",
    description: "For large-scale applications",
    features: [
      "Everything in Professional",
      "Unlimited projects",
      "Custom theme builder",
      "Advanced data tables",
      "Multi-tenancy support",
      "Dedicated Slack channel",
      "Custom component requests",
    ],
    cta: "Contact Us",
    popular: false,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--primary)] text-white">
              <BarChart3 className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold text-[var(--foreground)]">TailDash</span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]">Features</a>
            <a href="#preview" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]">Preview</a>
            <a href="#pricing" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">
              Live Demo
            </Button>
            <Button size="sm">
              Buy Now — $99
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-[var(--primary)]/5 blur-3xl" />
          <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-[var(--primary)]/10 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm">
              <Sparkles className="mr-1.5 h-3.5 w-3.5" />
              New: Tailwind CSS 4 + Next.js 15
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
              Build dashboards{" "}
              <span className="bg-gradient-to-r from-[var(--primary)] to-blue-400 bg-clip-text text-transparent">
                10x faster
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-[var(--muted-foreground)] sm:text-xl">
              A premium collection of 50+ production-ready Tailwind CSS dashboard components.
              Stop building from scratch. Ship your admin panel in hours, not weeks.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" className="w-full sm:w-auto">
                Get TailDash — $99
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                View Live Demo
              </Button>
            </div>
            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-[var(--muted-foreground)]">
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-500" /> Lifetime updates
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-500" /> Full source code
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-500" /> TypeScript
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="border-y border-[var(--border)] bg-[var(--muted)]/30">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-8">
            <p className="text-sm font-medium text-[var(--muted-foreground)]">
              Trusted by 2,500+ developers and teams worldwide
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 opacity-50">
              {["Vercel", "Stripe", "Notion", "Linear", "Supabase"].map((company) => (
                <span key={company} className="text-lg font-bold text-[var(--muted-foreground)]">
                  {company}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="ml-2 text-sm text-[var(--muted-foreground)]">4.9/5 from 380+ reviews</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4">Features</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
              Everything you need to ship fast
            </h2>
            <p className="mt-4 text-lg text-[var(--muted-foreground)]">
              Carefully crafted components that work together seamlessly. No configuration headaches.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="relative rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 transition-shadow hover:shadow-lg">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-[var(--foreground)]">{feature.title}</h3>
                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Component Preview */}
      <section id="preview" className="bg-[var(--muted)]/30 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4">What&apos;s Inside</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
              Production-ready components
            </h2>
            <p className="mt-4 text-lg text-[var(--muted-foreground)]">
              Every component is designed to be copied, customized, and shipped.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2">
            {previewComponents.map((component) => {
              const Icon = component.icon;
              return (
                <Card key={component.title} className="group cursor-pointer transition-all hover:shadow-lg hover:border-[var(--primary)]/30">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-[var(--primary)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <ChevronRight className="h-5 w-5 text-[var(--muted-foreground)] transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <h3 className="mb-1 font-semibold text-[var(--foreground)]">{component.title}</h3>
                    <p className="text-sm text-[var(--muted-foreground)]">{component.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4">Pricing</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
              One-time payment. Lifetime access.
            </h2>
            <p className="mt-4 text-lg text-[var(--muted-foreground)]">
              No subscriptions. No hidden fees. Pay once, use forever.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3">
            {pricingPlans.map((plan) => (
              <Card
                key={plan.name}
                className={`relative flex flex-col ${
                  plan.popular
                    ? "border-[var(--primary)] shadow-xl shadow-[var(--primary)]/10 scale-105"
                    : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="px-3 py-1">Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="pt-6">
                  <CardTitle className="text-lg">{plan.name}</CardTitle>
                  <p className="text-sm text-[var(--muted-foreground)]">{plan.description}</p>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-[var(--foreground)]">{plan.price}</span>
                    <span className="text-[var(--muted-foreground)]"> one-time</span>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <ul className="mb-8 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                        <span className="text-[var(--foreground)]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={plan.popular ? "default" : "outline"}
                    className="w-full"
                    size="lg"
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[var(--border)] bg-[var(--primary)]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to build faster?
            </h2>
            <p className="mt-4 text-lg text-blue-100">
              Join 2,500+ developers who ship admin dashboards in record time.
              Get instant access to all components and lifetime updates.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="bg-white text-[var(--primary)] hover:bg-blue-50 w-full sm:w-auto"
              >
                Get TailDash — $99
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 w-full sm:w-auto"
              >
                View Documentation
              </Button>
            </div>
            <p className="mt-4 text-sm text-blue-200">
              30-day money-back guarantee · Instant download · Full source code
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] bg-[var(--background)]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--primary)] text-white">
                <BarChart3 className="h-4 w-4" />
              </div>
              <span className="text-sm font-semibold text-[var(--foreground)]">TailDash</span>
            </div>
            <p className="text-sm text-[var(--muted-foreground)]">
              © 2025 TailDash. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
