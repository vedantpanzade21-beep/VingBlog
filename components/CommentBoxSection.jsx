import { useState } from 'react';
import { Send } from 'lucide-react';
export default function CommentBoxSection({ onSubmit }) {
    const [content, setContent] = useState('');
    const SubmitHandler = async (e) => {
        e.preventDefault();
        if(!content.trim());
        await onSubmit(content)
        setContent('');
        
    }
  return (
        <form
            onSubmit={SubmitHandler}
            className="w-full space-y-3"
        >

            <div className="flex items-end gap-2 rounded-xl border border-gray-300 dark:border-gray-700 p-3 focus-within:border-blue-500 transition-colors">
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Share your thoughts..."
                    rows={2}
                    className="min-w-0 w-full text-zinc-700 dark:text-zinc-200  resize-none bg-transparent text-sm outline-none"
                />

                <button
                    type="submit"
                    disabled={!content.trim()}
                    className="rounded-lg accent-bg-70
                    hover:accent-bg p-2 text-white
                    disabled:opacity-40
                    disabled:cursor-not-allowed transition-all"
                >
                    <Send size={18} />
                </button>
            </div>
        </form>
    );
}

