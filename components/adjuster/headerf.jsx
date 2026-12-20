import { X } from 'lucide-react';
import {} from 'react';

export default function Headerf({
  onToggle,
}
) {
    
    return (
      <div className="w-full border border-zinc-200 dark:border-zinc-700 flex items-center justify-end bg-white dark:bg-zinc-900 p-5 sm:p-7 shadow-lg">

        <p
        className='mr-36 text-gray-800 dark:text-white font-bold text-2xl tracking-tight'
        >Customize Your Own Blog UI</p>
        <button
        onClick={onToggle}
        className='h-6  w-6 accent-bg flex items-center justify-center border border-cyan-50'
        >
            <X 
            size={22}
            />
        </button>
      </div>
    );
} 