import React from 'react';
import { LockKeyholeOpen , LockKeyholeIcon } from 'lucide-react';
export default function Showbutton ({
    className = "",
    show = false,
    ...props
}) {
    return (
            <button
className={`h-10 w-10 shrink-0 mb-0 mt-0 self-end bg-gray-300 rounded-lg flex justify-center items-center border border-gray-500 ${className}`}       {...props}
            >
                {show ?  <LockKeyholeIcon
                size={24}
                className= 'accent-text'
                />:<LockKeyholeOpen
                size={24}
                className='accent-text'
                /> } 
            </button>
    );
}
