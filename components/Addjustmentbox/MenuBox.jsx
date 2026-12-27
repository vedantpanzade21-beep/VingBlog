import React from 'react'
import Category from '../Filterisation/Catogory';
export default function MenuBox() {
  return (
        <aside
            className="
                fixed top-16 right-2 z-50
                w-[min(18rem,calc(100vw-1rem))]
                max-h-[min(70dvh,calc(100dvh-5rem))]
                sm:top-24 sm:right-4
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