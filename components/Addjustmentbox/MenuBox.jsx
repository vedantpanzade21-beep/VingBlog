import React from 'react'
import Category from '../Filterisation/Catogory';
export default function MenuBox() {
  return (
        <aside
            className="
                fixed top-40 right-4 z-50
                w-72 max-w-[90vw]
                max-h-[70vh]
                overflow-y-auto overflow-x-hidden
                rounded-2xl
                bg-white dark:bg-zinc-900
                border border-gray-200 dark:border-gray-800
                shadow-xl
                p-3
            "
        >
            <Category/>
        </aside>
    );
}