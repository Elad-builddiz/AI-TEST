"use client"

import { TasksProvider } from "@/lib/contexts/tasks-context"

export function Providers({ children }: { children: React.ReactNode }) {
  return <TasksProvider>{children}</TasksProvider>
}
