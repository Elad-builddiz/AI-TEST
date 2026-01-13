"use client"

import { formatDate } from "@/lib/utils"
import { useTasksContext } from "@/lib/contexts/tasks-context"

export function Header() {
  const { getTodayTasks, getCompletedTodayTasks, getUpcomingTasks } = useTasksContext()
  
  const todayTasks = getTodayTasks()
  const completedToday = getCompletedTodayTasks()
  const upcomingTasks = getUpcomingTasks()
  
  const currentDate = formatDate(new Date())

  return (
    <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-4 py-5 sm:py-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl bg-gradient-to-r from-pink-500 to-pink-400 bg-clip-text text-transparent">
              {currentDate}
            </h1>
          </div>
          <div className="flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-50">
              <span className="text-muted-foreground">Today:</span>
              <span className="font-bold text-blue-700">{todayTasks.length}</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-50">
              <span className="text-muted-foreground">Completed:</span>
              <span className="font-bold text-green-700">
                {completedToday.length}
              </span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-50">
              <span className="text-muted-foreground">Upcoming:</span>
              <span className="font-bold text-purple-700">{upcomingTasks.length}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
