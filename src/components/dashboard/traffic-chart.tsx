"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const data = [
  { day: "Mon", visitors: 2400, pageViews: 4400 },
  { day: "Tue", visitors: 1398, pageViews: 3210 },
  { day: "Wed", visitors: 3800, pageViews: 5800 },
  { day: "Thu", visitors: 3908, pageViews: 5600 },
  { day: "Fri", visitors: 4800, pageViews: 7200 },
  { day: "Sat", visitors: 3200, pageViews: 5100 },
  { day: "Sun", visitors: 2100, pageViews: 3800 },
];

export function TrafficChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Weekly Traffic</CardTitle>
        <CardDescription>Visitors and page views this week</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="day"
                stroke="var(--muted-foreground)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="var(--muted-foreground)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Bar
                dataKey="visitors"
                fill="var(--primary)"
                radius={[4, 4, 0, 0]}
                maxBarSize={32}
              />
              <Bar
                dataKey="pageViews"
                fill="var(--primary)"
                opacity={0.3}
                radius={[4, 4, 0, 0]}
                maxBarSize={32}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
