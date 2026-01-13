"use client"

import { useState } from "react"
import { Task } from "@/lib/types"
import { Header } from "@/components/header"
import { QuickAddTask } from "@/components/quick-add-task"
import { TaskList } from "@/components/task-list"
import { EditTaskDialog } from "@/components/edit-task-dialog"
import { StatsPanel } from "@/components/stats-panel"
import { useTasksContext } from "@/lib/contexts/tasks-context"

export default function Home() {
  const {
    getSortedTodayTasks,
    getSortedUpcomingTasks,
    getSortedInboxTasks,
  } = useTasksContext()

  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  const handleEdit = (task: Task) => {
    setEditingTask(task)
    setIsEditDialogOpen(true)
  }

  const handleCloseEditDialog = () => {
    setIsEditDialogOpen(false)
    setEditingTask(null)
  }

  const todayTasks = getSortedTodayTasks()
  const upcomingTasks = getSortedUpcomingTasks()
  const inboxTasks = getSortedInboxTasks()

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />
      <QuickAddTask />
      <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_480px] px-4 py-6">
        <div className="min-w-0 space-y-6">
          <TaskList
            todayTasks={todayTasks}
            upcomingTasks={upcomingTasks}
            inboxTasks={inboxTasks}
            onEdit={handleEdit}
          />
        </div>
        <div className="lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)] lg:overflow-y-auto">
          <StatsPanel />
        </div>
      </div>
      <EditTaskDialog
        task={editingTask}
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
      />
    </div>
  )
}
