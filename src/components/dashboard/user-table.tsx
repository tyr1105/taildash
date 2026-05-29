"use client";

import React, { useState, useMemo } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, ChevronLeft, ChevronRight, Trash2, Download, Filter } from "lucide-react";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Inactive" | "Pending";
  joined: string;
  avatar: string;
  selected?: boolean;
}

const mockUsers: User[] = [
  { id: 1, name: "Sarah Johnson", email: "sarah@example.com", role: "Admin", status: "Active", joined: "2024-01-15", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Sarah" },
  { id: 2, name: "Michael Chen", email: "michael@example.com", role: "Editor", status: "Active", joined: "2024-02-20", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Michael" },
  { id: 3, name: "Emily Davis", email: "emily@example.com", role: "Viewer", status: "Inactive", joined: "2024-03-10", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Emily" },
  { id: 4, name: "James Wilson", email: "james@example.com", role: "Editor", status: "Active", joined: "2024-04-05", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=James" },
  { id: 5, name: "Olivia Martinez", email: "olivia@example.com", role: "Admin", status: "Active", joined: "2024-05-12", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Olivia" },
  { id: 6, name: "Daniel Brown", email: "daniel@example.com", role: "Viewer", status: "Pending", joined: "2024-06-18", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Daniel" },
  { id: 7, name: "Sophia Lee", email: "sophia@example.com", role: "Editor", status: "Active", joined: "2024-07-22", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Sophia" },
  { id: 8, name: "William Taylor", email: "william@example.com", role: "Viewer", status: "Inactive", joined: "2024-08-30", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=William" },
  { id: 9, name: "Ava Anderson", email: "ava@example.com", role: "Admin", status: "Active", joined: "2024-09-14", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Ava" },
  { id: 10, name: "Ethan Thomas", email: "ethan@example.com", role: "Editor", status: "Pending", joined: "2024-10-01", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Ethan" },
  { id: 11, name: "Isabella Jackson", email: "isabella@example.com", role: "Viewer", status: "Active", joined: "2024-10-20", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Isabella" },
  { id: 12, name: "Mason White", email: "mason@example.com", role: "Editor", status: "Active", joined: "2024-11-05", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Mason" },
];

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  Active: "default",
  Inactive: "destructive",
  Pending: "outline",
};

const PAGE_SIZE = 5;

export function UserTable() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  const filtered = useMemo(() => {
    return mockUsers.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());
      const matchesRole = roleFilter === "All" || user.role === roleFilter;
      const matchesStatus = statusFilter === "All" || user.status === statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [search, roleFilter, statusFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === paginated.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(paginated.map((u) => u.id)));
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">User Management</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
            <Input
              placeholder="Search users…"
              className="pl-9"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            />
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <Filter className="h-4 w-4 text-[var(--muted-foreground)]" />
              <select
                className="h-9 rounded-lg border border-[var(--border)] bg-transparent px-2 text-sm text-[var(--foreground)]"
                value={roleFilter}
                onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }}
              >
                <option value="All">All Roles</option>
                <option value="Admin">Admin</option>
                <option value="Editor">Editor</option>
                <option value="Viewer">Viewer</option>
              </select>
            </div>
            <select
              className="h-9 rounded-lg border border-[var(--border)] bg-transparent px-2 text-sm text-[var(--foreground)]"
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedIds.size > 0 && (
          <div className="mb-3 flex items-center gap-2 rounded-lg bg-[var(--muted)] px-3 py-2">
            <span className="text-sm text-[var(--muted-foreground)]">{selectedIds.size} selected</span>
            <Button variant="ghost" size="sm" className="text-[var(--destructive)]">
              <Trash2 className="mr-1 h-3 w-3" /> Delete
            </Button>
            <Button variant="ghost" size="sm">
              <Download className="mr-1 h-3 w-3" /> Export
            </Button>
          </div>
        )}

        {/* Table */}
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">
                <input
                  type="checkbox"
                  checked={paginated.length > 0 && selectedIds.size === paginated.length}
                  onChange={toggleSelectAll}
                  className="h-4 w-4 rounded border-[var(--border)]"
                />
              </TableHead>
              <TableHead>User</TableHead>
              <TableHead className="hidden sm:table-cell">Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">Joined</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginated.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <input
                    type="checkbox"
                    checked={selectedIds.has(user.id)}
                    onChange={() => toggleSelect(user.id)}
                    className="h-4 w-4 rounded border-[var(--border)]"
                  />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{user.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-[var(--foreground)]">{user.name}</p>
                      <p className="text-xs text-[var(--muted-foreground)]">{user.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  <span className="text-sm text-[var(--muted-foreground)]">{user.role}</span>
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariant[user.status]}>{user.status}</Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell text-sm text-[var(--muted-foreground)]">
                  {user.joined}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {/* Pagination */}
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-[var(--muted-foreground)]">
            Showing {((page - 1) * PAGE_SIZE) + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Button
                key={p}
                variant={p === page ? "default" : "outline"}
                size="sm"
                className="h-8 w-8 p-0"
                onClick={() => setPage(p)}
              >
                {p}
              </Button>
            ))}
            <Button
              variant="outline"
              size="sm"
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
