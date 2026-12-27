import { Menu, X } from 'lucide-react';
import React from 'react';

export default function MenuComp({
    onToggle,
    isOpen
}){
    return (
        <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-gray-200 dark:bg-zinc-800">
            <button
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full accent-bg"
            onClick={onToggle}
            >
               {isOpen ? <X 
               size={24}
               className='text-white'
               />
                :  <Menu
                size={24}
                className='text-white'
                />}
            </button>
        </div>
    );
}