import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const products = [
  { name: "MacBook Pro 16\"", sales: 342, revenue: "$856,158", percentage: 95 },
  { name: "iPhone 15 Pro Max", sales: 287, revenue: "$401,093", percentage: 80 },
  { name: "iPad Air M2", sales: 198, revenue: "$158,202", percentage: 55 },
  { name: "AirPods Pro 2", sales: 156, revenue: "$38,844", percentage: 43 },
  { name: "Apple Watch Ultra 2", sales: 124, revenue: "$98,876", percentage: 34 },
];

export function TopProducts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Top Products</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-5">
          {products.map((product) => (
            <div key={product.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[var(--foreground)]">{product.name}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    {product.sales} sales · {product.revenue}
                  </p>
                </div>
                <span className="text-sm font-semibold text-[var(--foreground)]">{product.percentage}%</span>
              </div>
              <Progress value={product.percentage} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
