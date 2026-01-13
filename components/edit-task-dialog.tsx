"use client"

import { useState, useEffect } from "react"
import { Task, Priority } from "@/lib/types"
import { useTasksContext } from "@/lib/contexts/tasks-context"
import { getTodayDateString } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CategorySelect } from "./category-select"

interface EditTaskDialogProps {
  task: Task | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function EditTaskDialog({
  task,
  open,
  onOpenChange,
}: EditTaskDialogProps) {
  const { updateTask } = useTasksContext()
  const [title, setTitle] = useState("")
  const [priority, setPriority] = useState<Priority>("medium")
  const [deadline, setDeadline] = useState<string>("")
  const [categoryId, setCategoryId] = useState<string | null>(null)

  useEffect(() => {
    if (task) {
      setTitle(task.title)
      setPriority(task.priority)
      // Extract YYYY-MM-DD from ISO string for date input
      const deadlineDate = task.deadline 
        ? task.deadline.split("T")[0] 
        : getTodayDateString()
      setDeadline(deadlineDate)
      setCategoryId(task.categoryId)
    }
  }, [task])

  const handleSave = () => {
    if (!task || !title.trim()) return

    // Convert deadline to ISO format if provided (use UTC to avoid timezone issues)
    const deadlineISO = deadline ? new Date(deadline + "T00:00:00Z").toISOString() : null

    updateTask(task.id, {
      title: title.trim(),
      priority,
      deadline: deadlineISO,
      categoryId,
    })

    onOpenChange(false)
  }

  if (!task) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Task</DialogTitle>
          <DialogDescription>
            Make changes to your task. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="edit-title">Title</Label>
            <Input
              id="edit-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task title"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-priority">Priority</Label>
            <Select
              value={priority}
              onValueChange={(v) => setPriority(v as Priority)}
            >
              <SelectTrigger id="edit-priority">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-deadline">Deadline</Label>
            <Input
              id="edit-deadline"
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Category</Label>
            <CategorySelect value={categoryId} onValueChange={setCategoryId} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
