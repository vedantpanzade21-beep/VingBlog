import { X } from 'lucide-react';
import {} from 'react';

export default function Headerf({
  onToggle,
}
) {
    
    return (
      <div className="flex w-full items-center justify-between gap-3 border border-zinc-200 bg-white p-4 shadow-lg dark:border-zinc-700 dark:bg-zinc-900 sm:p-6">

        <p
        className="min-w-0 text-base font-bold tracking-tight text-gray-800 dark:text-white sm:text-2xl"
        >Customize Your Own Blog UI</p>
        <button
        onClick={onToggle}
        aria-label="Close customize panel"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg accent-bg"
        >
            <X 
            size={22}
            />
        </button>
      </div>
    );
} 