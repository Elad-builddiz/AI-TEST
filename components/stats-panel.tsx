"use client"

import { useTasksContext } from "@/lib/contexts/tasks-context"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { format, subDays, startOfDay } from "date-fns"

export function StatsPanel() {
  const {
    getTasksCreatedLast7Days,
    getTasksCompletedLast7Days,
  } = useTasksContext()

  const createdTasks = getTasksCreatedLast7Days()
  const completedTasks = getTasksCompletedLast7Days()

  // Prepare data for charts - last 7 days
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i)
    const dateKey = format(startOfDay(date), "yyyy-MM-dd")
    const dateLabel = format(date, "dd.MM")

    return {
      date: dateLabel,
      dateKey,
      created: createdTasks.filter(
        (task) => task.createdAt.split("T")[0] === dateKey
      ).length,
      completed: completedTasks.filter(
        (task) => task.completedAt?.split("T")[0] === dateKey
      ).length,
    }
  })

  const totalCreated = createdTasks.length
  const totalCompleted = completedTasks.length

  return (
    <div className="border-t bg-gradient-to-b from-white to-gray-50/50 p-5 sm:p-6 shadow-sm">
      <div className="container mx-auto">
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Statistics (Last 7 Days)</h2>
          <div className="flex flex-col gap-3 text-sm sm:flex-row sm:gap-6">
            <div className="px-4 py-2 rounded-lg bg-blue-50 border border-blue-100">
              <span className="text-muted-foreground">Total Created: </span>
              <span className="font-bold text-blue-700 text-base">{totalCreated}</span>
            </div>
            <div className="px-4 py-2 rounded-lg bg-green-50 border border-green-100">
              <span className="text-muted-foreground">Total Completed: </span>
              <span className="font-bold text-green-700 text-base">{totalCompleted}</span>
            </div>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-1 xl:grid-cols-2">
          <div className="bg-white rounded-xl p-4 shadow-sm border">
            <h3 className="text-sm font-semibold mb-4 text-gray-700">Tasks Created Per Day</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={last7Days}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }} 
                />
                <Bar dataKey="created" fill="#6366f1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border">
            <h3 className="text-sm font-semibold mb-4 text-gray-700">Tasks Completed Per Day</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={last7Days}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }} 
                />
                <Bar dataKey="completed" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
