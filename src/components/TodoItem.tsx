import { Todo } from "@/types/todo";
import { Trash2, Check, Pencil } from "lucide-react";
import { cn } from "@/lib/utils";

interface TodoItemProps {
    todo: Todo;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (todo: Todo) => void;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
    return (
        <div className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0 group">
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={() => onToggle(todo.id)}
                    className={cn(
                        "w-6 h-6 rounded-md border flex items-center justify-center transition-colors",
                        todo.completed
                            ? "bg-gray-900 border-gray-900 text-white"
                            : "bg-white border-gray-300 hover:border-gray-400"
                    )}
                >
                    {todo.completed && <Check size={14} strokeWidth={3} />}
                </button>
                <div className="flex flex-col">
                    <span
                        className={cn(
                            "text-base transition-colors",
                            todo.completed ? "text-gray-400 line-through" : "text-gray-900"
                        )}
                    >
                        {todo.text}
                    </span>
                    {todo.created_at && (
                        <span className="text-xs text-gray-400 mt-0.5">
                            {new Date(todo.created_at).toLocaleDateString('en-US', {
                                month: '2-digit',
                                day: '2-digit',
                            }).replace('/', '-') + ' ' +
                                new Date(todo.created_at).toLocaleTimeString('en-US', {
                                    hour12: false,
                                    hour: '2-digit',
                                    minute: '2-digit'
                                })}
                        </span>
                    )}
                </div>
            </div>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={() => onEdit(todo)}
                    className="text-gray-400 hover:text-blue-500 transition-colors p-2"
                    aria-label="Edit todo"
                >
                    <Pencil size={18} />
                </button>
                <button
                    onClick={() => onDelete(todo.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors p-2"
                    aria-label="Delete todo"
                >
                    <Trash2 size={18} />
                </button>
            </div>
        </div>
    );
}
