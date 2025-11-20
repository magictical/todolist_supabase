"use client";

import { useState, useEffect, useMemo } from "react";
import { TodoInput } from "@/components/TodoInput";
import { TodoList } from "@/components/TodoList";
import { EditTodoModal } from "@/components/EditTodoModal";
import { Todo } from "@/types/todo";
import { supabase } from "@/lib/supabase";
import { ArrowUpDown } from "lucide-react";
import { cn } from "@/lib/utils";

type FilterType = "all" | "active" | "completed";
type SortOrder = "asc" | "desc";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [filter, setFilter] = useState<FilterType>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  const filteredTodos = useMemo(() => {
    let result = [...todos];

    // Filter
    if (filter === "active") {
      result = result.filter((todo) => !todo.completed);
    } else if (filter === "completed") {
      result = result.filter((todo) => todo.completed);
    }

    // Sort
    result.sort((a, b) => {
      const dateA = new Date(a.created_at || 0).getTime();
      const dateB = new Date(b.created_at || 0).getTime();
      return sortOrder === "desc" ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [todos, filter, sortOrder]);

  // Fetch todos from Supabase
  useEffect(() => {
    fetchTodos();

    // Subscribe to realtime changes
    const channel = supabase
      .channel("todos_channel")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "todos",
        },
        (payload) => {
          console.log("Realtime event received:", payload);

          if (payload.eventType === "INSERT") {
            setTodos((prev) => {
              if (prev.some((todo) => todo.id === payload.new.id)) return prev;
              return [payload.new as Todo, ...prev];
            });
          } else if (payload.eventType === "UPDATE") {
            setTodos((prev) =>
              prev.map((todo) =>
                todo.id === payload.new.id ? (payload.new as Todo) : todo
              )
            );
          } else if (payload.eventType === "DELETE") {
            setTodos((prev) => prev.filter((todo) => todo.id !== payload.old.id));
          }
        }
      )
      .subscribe((status) => {
        console.log("Subscription status:", status);
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("todos")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      if (data) setTodos(data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (text: string) => {
    try {
      const { data, error } = await supabase
        .from("todos")
        .insert([{ text }])
        .select()
        .single();

      if (error) {
        console.error("Supabase error details:", {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code
        });
        throw error;
      }
      if (data) {
        setTodos((prev) => [data, ...prev]);
      }
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };

  const handleToggle = async (id: string) => {
    try {
      // Optimistic update
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      );

      const todoToUpdate = todos.find((t) => t.id === id);
      if (!todoToUpdate) return;

      const { error } = await supabase
        .from("todos")
        .update({ completed: !todoToUpdate.completed })
        .eq("id", id);

      if (error) {
        // Revert on error
        setTodos((prev) =>
          prev.map((todo) =>
            todo.id === id ? { ...todo, completed: todoToUpdate.completed } : todo
          )
        );
        throw error;
      }
    } catch (error) {
      console.error("Error toggling todo:", error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      // Optimistic update
      setTodos((prev) => prev.filter((todo) => todo.id !== id));

      const { error } = await supabase
        .from("todos")
        .delete()
        .eq("id", id);

      if (error) {
        // Revert (would need to re-fetch or keep deleted item in memory, 
        // for simplicity we just log error and maybe re-fetch)
        console.error("Error deleting todo:", error);
        fetchTodos();
      }
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  const handleUpdate = async (id: string, newText: string) => {
    try {
      // Optimistic update
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id ? { ...todo, text: newText } : todo
        )
      );

      const { error } = await supabase
        .from("todos")
        .update({ text: newText })
        .eq("id", id);

      if (error) {
        console.error("Error updating todo:", error);
        fetchTodos(); // Revert on error
        throw error;
      }
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };

  return (
    <main className="min-h-screen bg-[#F9FAFB] py-20 px-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-10">
          Todo 리스트
        </h1>

        <TodoInput onAdd={handleAdd} />

        <div className="flex items-center justify-between mb-4">
          <div className="flex p-1 bg-gray-100 rounded-lg">
            {(["all", "active", "completed"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "px-4 py-1.5 text-sm font-medium rounded-md transition-all",
                  filter === f
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                )}
              >
                {f === "all" ? "전체" : f === "active" ? "진행중" : "완료"}
              </button>
            ))}
          </div>

          <button
            onClick={() => setSortOrder((prev) => (prev === "desc" ? "asc" : "desc"))}
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors px-2 py-1 rounded-md hover:bg-gray-100"
          >
            <ArrowUpDown size={14} />
            {sortOrder === "desc" ? "최신순" : "오래된순"}
          </button>
        </div>

        {loading ? (
          <div className="text-center py-10 text-gray-500">로딩 중...</div>
        ) : (
          <TodoList
            todos={filteredTodos}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEdit={setEditingTodo}
          />
        )}

        <EditTodoModal
          isOpen={!!editingTodo}
          todo={editingTodo}
          onClose={() => setEditingTodo(null)}
          onSave={handleUpdate}
        />
      </div>
    </main>
  );
}
