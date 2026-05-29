import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const orders = [
  { id: "ORD-7821", customer: "Sarah Johnson", product: "MacBook Pro 16\"", amount: "$2,499.00", status: "Completed", date: "2025-05-28" },
  { id: "ORD-7820", customer: "Michael Chen", product: "iPhone 15 Pro", amount: "$1,199.00", status: "Processing", date: "2025-05-28" },
  { id: "ORD-7819", customer: "Emily Davis", product: "AirPods Max", amount: "$549.00", status: "Completed", date: "2025-05-27" },
  { id: "ORD-7818", customer: "James Wilson", product: "iPad Air M2", amount: "$799.00", status: "Shipped", date: "2025-05-27" },
  { id: "ORD-7817", customer: "Olivia Martinez", product: "Apple Watch Ultra 2", amount: "$799.00", status: "Completed", date: "2025-05-26" },
  { id: "ORD-7816", customer: "Daniel Brown", product: "Magic Keyboard", amount: "$299.00", status: "Cancelled", date: "2025-05-26" },
  { id: "ORD-7815", customer: "Sophia Lee", product: "Studio Display", amount: "$1,599.00", status: "Processing", date: "2025-05-25" },
  { id: "ORD-7814", customer: "William Taylor", product: "Mac Mini M2 Pro", amount: "$1,299.00", status: "Shipped", date: "2025-05-25" },
];

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  Completed: "default",
  Processing: "secondary",
  Shipped: "outline",
  Cancelled: "destructive",
};

export function RecentOrdersTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Recent Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead className="hidden md:table-cell">Product</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden sm:table-cell">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell className="hidden md:table-cell">{order.product}</TableCell>
                <TableCell>{order.amount}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant[order.status] ?? "outline"}>
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell className="hidden sm:table-cell text-[var(--muted-foreground)]">
                  {order.date}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
