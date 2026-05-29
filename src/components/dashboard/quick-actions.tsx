import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Package, FileDown, Send } from "lucide-react";

const actions = [
  {
    label: "New Order",
    icon: ShoppingCart,
    description: "Create a new order",
    variant: "default" as const,
  },
  {
    label: "Add Product",
    icon: Package,
    description: "Add a new product",
    variant: "outline" as const,
  },
  {
    label: "Export Report",
    icon: FileDown,
    description: "Download reports",
    variant: "outline" as const,
  },
  {
    label: "Send Invoice",
    icon: Send,
    description: "Send to customer",
    variant: "outline" as const,
  },
];

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <Button
                key={action.label}
                variant={action.variant}
                className="flex h-auto flex-col items-center gap-2 py-4"
              >
                <Icon className="h-5 w-5" />
                <div className="text-center">
                  <div className="text-sm font-medium">{action.label}</div>
                  <div className="text-xs opacity-70">{action.description}</div>
                </div>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
