"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTasksContext } from "@/lib/contexts/tasks-context";
import { Priority } from "@/lib/types";
import { getTodayDateString } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { CategorySelect } from "./category-select";

export function QuickAddTask() {
  const { createTask } = useTasksContext();
  const [priority, setPriority] = useState<Priority>("medium");
  const [deadline, setDeadline] = useState<string>(getTodayDateString());
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // #region agent log
    fetch("http://127.0.0.1:7243/ingest/d9302b10-45c2-4254-bbac-256243501ce1", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        location: "quick-add-task.tsx:27",
        message: "Component mounted - initial state",
        data: {
          priority,
          deadline,
          categoryId,
          titleInputExists: !!titleInputRef.current,
        },
        timestamp: Date.now(),
        sessionId: "debug-session",
        runId: "run1",
        hypothesisId: "D",
      }),
    }).catch(() => {});
    // #endregion
    // Auto-focus title input on mount
    titleInputRef.current?.focus();
    // #region agent log
    fetch("http://127.0.0.1:7243/ingest/d9302b10-45c2-4254-bbac-256243501ce1", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        location: "quick-add-task.tsx:30",
        message: "Focus attempt completed",
        data: { focused: document.activeElement === titleInputRef.current },
        timestamp: Date.now(),
        sessionId: "debug-session",
        runId: "run1",
        hypothesisId: "D",
      }),
    }).catch(() => {});
    // #endregion
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // #region agent log
    fetch("http://127.0.0.1:7243/ingest/d9302b10-45c2-4254-bbac-256243501ce1", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        location: "quick-add-task.tsx:32",
        message: "Form submit started",
        data: { priority, deadline, categoryId },
        timestamp: Date.now(),
        sessionId: "debug-session",
        runId: "run1",
        hypothesisId: "A,B,C",
      }),
    }).catch(() => {});
    // #endregion

    const formData = new FormData(e.currentTarget);
    const title = formData.get("title") as string;
    // #region agent log
    fetch("http://127.0.0.1:7243/ingest/d9302b10-45c2-4254-bbac-256243501ce1", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        location: "quick-add-task.tsx:36",
        message: "FormData extracted",
        data: { title, titleTrimmed: title?.trim() },
        timestamp: Date.now(),
        sessionId: "debug-session",
        runId: "run1",
        hypothesisId: "A",
      }),
    }).catch(() => {});
    // #endregion

    if (!title?.trim()) {
      // #region agent log
      fetch(
        "http://127.0.0.1:7243/ingest/d9302b10-45c2-4254-bbac-256243501ce1",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            location: "quick-add-task.tsx:38",
            message: "Submit aborted - empty title",
            data: {},
            timestamp: Date.now(),
            sessionId: "debug-session",
            runId: "run1",
            hypothesisId: "A",
          }),
        }
      ).catch(() => {});
      // #endregion
      return;
    }

    // Convert deadline to ISO format if provided (use UTC to avoid timezone issues)
    const deadlineISO = deadline
      ? new Date(deadline + "T00:00:00Z").toISOString()
      : null;
    // #region agent log
    fetch("http://127.0.0.1:7243/ingest/d9302b10-45c2-4254-bbac-256243501ce1", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        location: "quick-add-task.tsx:44",
        message: "Date conversion",
        data: {
          deadlineInput: deadline,
          deadlineISO,
          isValid: !isNaN(new Date(deadline + "T00:00:00Z").getTime()),
        },
        timestamp: Date.now(),
        sessionId: "debug-session",
        runId: "run1",
        hypothesisId: "A",
      }),
    }).catch(() => {});
    // #endregion

    createTask({
      title: title.trim(),
      priority,
      deadline: deadlineISO,
      categoryId,
    });
    // #region agent log
    fetch("http://127.0.0.1:7243/ingest/d9302b10-45c2-4254-bbac-256243501ce1", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        location: "quick-add-task.tsx:52",
        message: "Task created - before reset",
        data: { title: title.trim(), priority, deadlineISO, categoryId },
        timestamp: Date.now(),
        sessionId: "debug-session",
        runId: "run1",
        hypothesisId: "B",
      }),
    }).catch(() => {});
    // #endregion

    // Reset form
    formRef.current?.reset();
    const newDeadline = getTodayDateString();
    setPriority("medium");
    setDeadline(newDeadline);
    setCategoryId(null);
    // #region agent log
    fetch("http://127.0.0.1:7243/ingest/d9302b10-45c2-4254-bbac-256243501ce1", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        location: "quick-add-task.tsx:58",
        message: "State reset completed",
        data: {
          newPriority: "medium",
          newDeadline,
          newCategoryId: null,
          formReset: !!formRef.current,
        },
        timestamp: Date.now(),
        sessionId: "debug-session",
        runId: "run1",
        hypothesisId: "B,C,E",
      }),
    }).catch(() => {});
    // #endregion
    titleInputRef.current?.focus();
    // #region agent log
    fetch("http://127.0.0.1:7243/ingest/d9302b10-45c2-4254-bbac-256243501ce1", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        location: "quick-add-task.tsx:59",
        message: "Focus after reset",
        data: {
          focused: document.activeElement === titleInputRef.current,
          activeElement: document.activeElement?.tagName,
        },
        timestamp: Date.now(),
        sessionId: "debug-session",
        runId: "run1",
        hypothesisId: "D",
      }),
    }).catch(() => {});
    // #endregion
  };

  return (
    <div className="border-b bg-gradient-to-b from-white to-gray-50/50 p-4 sm:p-6 shadow-sm">
      <div className="container mx-auto max-w-7xl">
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <div className="flex-1 min-w-0">
              <Label htmlFor="title" className="sr-only">
                Task Title
              </Label>
              <Input
                id="title"
                name="title"
                ref={titleInputRef}
                type="text"
                placeholder="What needs to be done?"
                required
                className="w-full h-11 text-base shadow-sm focus:shadow-md transition-shadow"
              />
            </div>

            <div className="flex flex-col gap-2 md:w-36">
              <Label
                htmlFor="priority"
                className="text-xs sm:text-sm font-medium"
              >
                Priority
              </Label>
              <Select
                value={priority}
                onValueChange={(v) => {
                  // #region agent log
                  fetch(
                    "http://127.0.0.1:7243/ingest/d9302b10-45c2-4254-bbac-256243501ce1",
                    {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        location: "quick-add-task.tsx:84",
                        message: "Priority changed",
                        data: { oldPriority: priority, newPriority: v },
                        timestamp: Date.now(),
                        sessionId: "debug-session",
                        runId: "run1",
                        hypothesisId: "E",
                      }),
                    }
                  ).catch(() => {});
                  // #endregion
                  setPriority(v as Priority);
                }}
              >
                <SelectTrigger id="priority" className="h-11 shadow-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2 md:w-44">
              <Label
                htmlFor="deadline"
                className="text-xs sm:text-sm font-medium"
              >
                Deadline
              </Label>
              <Input
                id="deadline"
                type="date"
                value={deadline}
                onChange={(e) => {
                  // #region agent log
                  fetch(
                    "http://127.0.0.1:7243/ingest/d9302b10-45c2-4254-bbac-256243501ce1",
                    {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        location: "quick-add-task.tsx:102",
                        message: "Deadline changed",
                        data: {
                          oldDeadline: deadline,
                          newDeadline: e.target.value,
                          inputValue: e.target.value,
                        },
                        timestamp: Date.now(),
                        sessionId: "debug-session",
                        runId: "run1",
                        hypothesisId: "E",
                      }),
                    }
                  ).catch(() => {});
                  // #endregion
                  setDeadline(e.target.value);
                }}
                className="w-full h-11 shadow-sm focus:shadow-md transition-shadow"
              />
            </div>

            <div className="flex flex-col gap-2 md:w-52">
              <Label className="text-xs sm:text-sm font-medium">Category</Label>
              <CategorySelect
                value={categoryId}
                onValueChange={(v) => {
                  // #region agent log
                  fetch(
                    "http://127.0.0.1:7243/ingest/d9302b10-45c2-4254-bbac-256243501ce1",
                    {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        location: "quick-add-task.tsx:109",
                        message: "Category changed",
                        data: { oldCategoryId: categoryId, newCategoryId: v },
                        timestamp: Date.now(),
                        sessionId: "debug-session",
                        runId: "run1",
                        hypothesisId: "C,E",
                      }),
                    }
                  ).catch(() => {});
                  // #endregion
                  setCategoryId(v);
                }}
              />
            </div>

            <Button
              type="submit"
              className="w-full md:w-auto h-11 px-6 shadow-md hover:shadow-lg transition-all font-semibold"
            >
              Add Task
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
