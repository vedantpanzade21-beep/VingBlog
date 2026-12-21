
import { Bookmark } from "lucide-react";

export default function BookMarkButton({
    onToogle,
    isBookMarked
}) {
    return (
        <div>
            <button
                onClick={onToogle}
                aria-label={isBookMarked ? "Remove bookmark" : "Save bookmark"}
                title={isBookMarked ? "Saved" : "Save post"}
                className={`group flex items-center justify-center rounded-lg border p-2.5 shadow-sm transition-all duration-200 active:-translate-y-1 active:scale-95
                    ${isBookMarked
                        ? "border-blue-500 bg-blue-50 text-blue-600 dark:border-blue-400 dark:bg-blue-950/40 dark:text-blue-400"
                        : "border-gray-300 bg-white text-gray-600 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-blue-500 dark:hover:bg-blue-950/40 dark:hover:text-blue-400"
                    }`}
            >
               <Bookmark
    size={20}
    fill={isBookMarked ? "currentColor" : "none"}
    className={`transition-all duration-200 ${
        isBookMarked
            ? "accent-text"
            : "text-gray-500 hover:accent-text"
    }`}
/>
            </button>
        </div>
    );
}


