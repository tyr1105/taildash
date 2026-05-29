"use client";

import React from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Header } from "@/components/dashboard/header";
import { StatsCard } from "@/components/dashboard/stats-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { TrafficChart } from "@/components/dashboard/traffic-chart";
import { RecentOrdersTable } from "@/components/dashboard/recent-orders-table";
import { TopProducts } from "@/components/dashboard/top-products";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { DollarSign, Users, ShoppingCart, TrendingUp } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-[var(--background)]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-[var(--foreground)]">Dashboard</h1>
            <p className="text-sm text-[var(--muted-foreground)]">
              Welcome back, Alex! Here&apos;s what&apos;s happening today.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatsCard
              title="Total Revenue"
              value="$45,231"
              change={20.1}
              icon={<DollarSign className="h-6 w-6" />}
            />
            <StatsCard
              title="New Customers"
              value="2,350"
              change={15.3}
              icon={<Users className="h-6 w-6" />}
            />
            <StatsCard
              title="Total Orders"
              value="12,234"
              change={-2.4}
              icon={<ShoppingCart className="h-6 w-6" />}
            />
            <StatsCard
              title="Growth Rate"
              value="12.5%"
              change={4.1}
              icon={<TrendingUp className="h-6 w-6" />}
            />
          </div>

          {/* Charts Row */}
          <div className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-7">
            <div className="xl:col-span-4">
              <RevenueChart />
            </div>
            <div className="xl:col-span-3">
              <TrafficChart />
            </div>
          </div>

          {/* Orders Table */}
          <div className="mb-6">
            <RecentOrdersTable />
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <TopProducts />
            </div>
            <div className="lg:col-span-1">
              <ActivityFeed />
            </div>
            <div className="lg:col-span-1">
              <QuickActions />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
