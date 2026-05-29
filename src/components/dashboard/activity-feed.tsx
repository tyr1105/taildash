import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ShoppingCart, UserPlus, CreditCard, Package, MessageSquare, Star } from "lucide-react";

const activities = [
  {
    id: 1,
    user: "Sarah Johnson",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Sarah",
    action: "placed a new order",
    target: "#ORD-7821",
    time: "2 minutes ago",
    icon: ShoppingCart,
    color: "text-blue-500",
  },
  {
    id: 2,
    user: "Michael Chen",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Michael",
    action: "signed up as a new customer",
    target: "",
    time: "15 minutes ago",
    icon: UserPlus,
    color: "text-emerald-500",
  },
  {
    id: 3,
    user: "Emily Davis",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Emily",
    action: "processed payment for",
    target: "$549.00",
    time: "1 hour ago",
    icon: CreditCard,
    color: "text-purple-500",
  },
  {
    id: 4,
    user: "James Wilson",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=James",
    action: "updated product inventory for",
    target: "iPad Air M2",
    time: "2 hours ago",
    icon: Package,
    color: "text-orange-500",
  },
  {
    id: 5,
    user: "Olivia Martinez",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Olivia",
    action: "left a 5-star review on",
    target: "MacBook Pro 16\"",
    time: "3 hours ago",
    icon: Star,
    color: "text-yellow-500",
  },
  {
    id: 6,
    user: "Daniel Brown",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Daniel",
    action: "sent a support message",
    target: "",
    time: "5 hours ago",
    icon: MessageSquare,
    color: "text-pink-500",
  },
];

export function ActivityFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <div key={activity.id} className="flex gap-3">
                <div className="relative">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={activity.avatar} alt={activity.user} />
                    <AvatarFallback>{activity.user[0]}</AvatarFallback>
                  </Avatar>
                  <div
                    className={`absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--card)] ${activity.color}`}
                  >
                    <Icon className="h-2.5 w-2.5" />
                  </div>
                  {index < activities.length - 1 && (
                    <div className="absolute left-1/2 top-10 h-full w-px -translate-x-1/2 bg-[var(--border)]" />
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <p className="text-sm text-[var(--foreground)]">
                    <span className="font-medium">{activity.user}</span>{" "}
                    {activity.action}{" "}
                    {activity.target && (
                      <span className="font-medium text-[var(--primary)]">{activity.target}</span>
                    )}
                  </p>
                  <p className="text-xs text-[var(--muted-foreground)]">{activity.time}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
