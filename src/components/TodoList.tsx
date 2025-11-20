import { Todo } from "@/types/todo";
import { Card } from "./ui/Card";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
    todos: Todo[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (todo: Todo) => void;
}

export function TodoList({ todos, onToggle, onDelete, onEdit }: TodoListProps) {
    return (
        <Card className="min-h-[300px]">
            <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-1">할 일 목록</h2>
                <p className="text-gray-500 text-sm">해야 할 일들을 관리해보세요.</p>
            </div>

            <div className="space-y-1">
                {todos.length === 0 ? (
                    <div className="text-center py-12 text-gray-400">
                        할 일이 없습니다. 새로운 할 일을 추가해보세요!
                    </div>
                ) : (
                    todos.map((todo) => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            onToggle={onToggle}
                            onDelete={onDelete}
                            onEdit={onEdit}
                        />
                    ))
                )}
            </div>
        </Card>
    );
}
