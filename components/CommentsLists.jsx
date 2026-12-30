import React from "react";
import { Trash2, Pencil, Check, X } from "lucide-react";

export default function CommentsList({ comments, onDelete, onEdit, userId }) {
    const [editingId, setEditingId] = React.useState(null);
    const [editText, setEditText] = React.useState("");

    const handleEdit = (comment) => {
        setEditingId(comment.$id);
        setEditText(comment.comment);
    };

    const handleSave = (comment) => {
        onEdit({
            ...comment,
            comment: editText
        });

        setEditingId(null);
    };

    return (
        <div className="space-y-4">
            {comments.length === 0 ? (
                <p className="text-gray-500  text-sm">
                    No comments yet. Be the first to comment!
                </p>
            ) : (
                comments.map((comment) => (
                    <div
                        key={comment.$id}
                        className="flex flex-col gap-3 rounded-xl border border-gray-200 p-3 dark:border-gray-700 sm:flex-row sm:items-start sm:justify-between sm:p-4"
                    >
                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium">
                                {comment?.name || "User"}
                            </p>

                            {editingId === comment.$id ? (
                                <input
                                    value={editText}
                                    onChange={(e) => setEditText(e.target.value)}
                                    className="w-full mt-2 p-2 rounded-lg bord bg-zinc-800 dark:bg-zinc-200"
                                />
                            ) : (
                                <p className="mt-1 text-sm text-gray-600 dark:text-gray-300 wrap-break-word">
                                    {comment.comment}
                                </p>
                            )}
                        </div>

                        {comment.userId === userId && (
                            <div className="flex shrink-0 gap-2">
                                {editingId === comment.$id ? (
                                    <>
                                        <button onClick={() => handleSave(comment)}>
                                            <Check size={17}
                                            className='dark:text-white'
                                            />
                                        </button>

                                        <button onClick={() => setEditingId(null)}>
                                            <X size={17} 
                                              className='dark:text-white'
                                            />
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button onClick={() => handleEdit(comment)}>
                                            <Pencil size={17} 
                                              className='dark:text-white'
                                            />
                                        </button>

                                        <button onClick={() => onDelete(comment.$id)}>
                                            <Trash2 size={17} 
                                              className='dark:text-white'
                                            />
                                        </button>
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                ))
            )}
        </div>
    );
}