
import { MessageCircle } from 'lucide-react';

export default function CommentButton({ onClick, count = 0 }) {
    return (
        <button
            onClick={onClick}
            className="flex items-center gap-2 rounded-lg px-3 py-2
            text-gray-600 hover:bg-gray-100 hover:text-blue-600
            dark:text-gray-300 dark:hover:bg-gray-800
            transition-all duration-200"
        >
            <MessageCircle size={20} />
            <span>Comment</span>
            <span>{count}</span>
        </button>
    );
}

