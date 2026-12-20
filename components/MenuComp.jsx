import { Menu, X } from 'lucide-react';
import React from 'react';

export default function MenuComp({
    onToggle,
    isOpen
}){
    return (
        <div className='h-20 bg-gray-200 dark:bg-zinc-700 w-20 flex justify-center items-center' >
            <button
            className='h-11 w-11 flex justify-center rounded-full accent-bg items-center '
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