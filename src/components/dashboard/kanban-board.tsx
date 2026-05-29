"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Clock } from "lucide-react";

interface KanbanCard {
  id: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  assignee: string;
  avatar: string;
  dueDate: string;
  tags: string[];
}

interface KanbanColumn {
  id: string;
  title: string;
  color: string;
  cards: KanbanCard[];
}

const initialColumns: KanbanColumn[] = [
  {
    id: "todo",
    title: "To Do",
    color: "bg-slate-500",
    cards: [
      {
        id: "TASK-101",
        title: "Design new landing page",
        description: "Create wireframes and high-fidelity mockups",
        priority: "high",
        assignee: "Sarah J.",
        avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Sarah",
        dueDate: "Jun 2",
        tags: ["Design", "UI"],
      },
      {
        id: "TASK-102",
        title: "Set up CI/CD pipeline",
        description: "Configure GitHub Actions for auto deployment",
        priority: "medium",
        assignee: "Michael C.",
        avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Michael",
        dueDate: "Jun 5",
        tags: ["DevOps"],
      },
      {
        id: "TASK-103",
        title: "Write API documentation",
        description: "Document all REST endpoints with examples",
        priority: "low",
        assignee: "Emily D.",
        avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Emily",
        dueDate: "Jun 8",
        tags: ["Docs"],
      },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    color: "bg-blue-500",
    cards: [
      {
        id: "TASK-104",
        title: "Implement user authentication",
        description: "OAuth2 + JWT token management",
        priority: "high",
        assignee: "James W.",
        avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=James",
        dueDate: "May 30",
        tags: ["Backend", "Security"],
      },
      {
        id: "TASK-105",
        title: "Dashboard analytics charts",
        description: "Build interactive chart components",
        priority: "medium",
        assignee: "Olivia M.",
        avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Olivia",
        dueDate: "Jun 1",
        tags: ["Frontend", "Charts"],
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    color: "bg-emerald-500",
    cards: [
      {
        id: "TASK-106",
        title: "Database schema design",
        description: "Design tables for user management module",
        priority: "high",
        assignee: "Daniel B.",
        avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Daniel",
        dueDate: "May 25",
        tags: ["Backend"],
      },
      {
        id: "TASK-107",
        title: "Setup project repository",
        description: "Initialize Next.js project with TypeScript",
        priority: "low",
        assignee: "Sarah J.",
        avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Sarah",
        dueDate: "May 22",
        tags: ["Setup"],
      },
    ],
  },
];

const priorityColors: Record<string, string> = {
  high: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  low: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
};

export function KanbanBoard() {
  const [columns] = useState(initialColumns);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Project Board</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {columns.map((column) => (
            <div key={column.id} className="space-y-3">
              {/* Column Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`h-2.5 w-2.5 rounded-full ${column.color}`} />
                  <h3 className="text-sm font-semibold text-[var(--foreground)]">{column.title}</h3>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--muted)] text-xs text-[var(--muted-foreground)]">
                    {column.cards.length}
                  </span>
                </div>
                <button className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>

              {/* Cards */}
              <div className="space-y-2">
                {column.cards.map((card) => (
                  <div
                    key={card.id}
                    className="cursor-grab rounded-lg border border-[var(--border)] bg-[var(--card)] p-3 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <div className="mb-2 flex items-start justify-between">
                      <span className="text-xs font-medium text-[var(--muted-foreground)]">{card.id}</span>
                      <span className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${priorityColors[card.priority]}`}>
                        {card.priority}
                      </span>
                    </div>
                    <h4 className="mb-1 text-sm font-medium text-[var(--foreground)]">{card.title}</h4>
                    <p className="mb-3 text-xs text-[var(--muted-foreground)] line-clamp-2">{card.description}</p>
                    <div className="mb-3 flex flex-wrap gap-1">
                      {card.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-[10px] px-1.5 py-0">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Avatar className="h-5 w-5">
                          <AvatarImage src={card.avatar} alt={card.assignee} />
                          <AvatarFallback className="text-[8px]">{card.assignee[0]}</AvatarFallback>
                        </Avatar>
                        <span className="text-xs text-[var(--muted-foreground)]">{card.assignee}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-[var(--muted-foreground)]">
                        <Clock className="h-3 w-3" />
                        {card.dueDate}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
