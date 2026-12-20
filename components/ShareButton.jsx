import { Share } from "lucide-react";

export default function ShareButton({ onClick }) {
  return (
    <div>
      <button
        onClick={onClick}
        className="group flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 active:scale-95 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-blue-500 dark:hover:bg-blue-950/40 dark:hover:text-blue-400"
      >
        <Share
          size={18}
        className="transition-transform duration-200 group-hover:-translate-y-0.5"
        />

        <span>Share</span>
      </button>
    </div>
  );
}
