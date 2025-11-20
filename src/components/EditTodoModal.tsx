import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Todo } from "@/types/todo";

interface EditTodoModalProps {
    isOpen: boolean;
    todo: Todo | null;
    onClose: () => void;
    onSave: (id: string, newText: string) => Promise<void>;
}

export function EditTodoModal({ isOpen, todo, onClose, onSave }: EditTodoModalProps) {
    const [text, setText] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (todo) {
            setText(todo.text);
        }
    }, [todo]);

    if (!isOpen || !todo) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim()) return;

        try {
            setIsSaving(true);
            await onSave(todo.id, text);
            onClose();
        } catch (error) {
            console.error("Failed to update todo:", error);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between p-4 border-b border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900">할 일 수정</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-4">
                    <div className="mb-4">
                        <label htmlFor="todo-text" className="block text-sm font-medium text-gray-700 mb-1">
                            내용
                        </label>
                        <input
                            id="todo-text"
                            type="text"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                            placeholder="할 일을 입력하세요"
                            autoFocus
                        />
                    </div>

                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors font-medium"
                            disabled={isSaving}
                        >
                            취소
                        </button>
                        <button
                            type="submit"
                            disabled={isSaving || !text.trim()}
                            className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSaving ? "저장 중..." : "저장"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
