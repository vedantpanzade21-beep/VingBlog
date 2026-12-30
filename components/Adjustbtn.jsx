import { SidebarClose, SidebarOpen } from 'lucide-react';

export default function Adjustbtn ({
    toggle,
    isOpen
}) {
    return (
        <div className='flex justify-center items-center h-10 w-10 cursor-pointer accent-bg rounded-lg border border-white dark:border-black'>
           <button
            className='w-full flex justify-center items-center cursor-pointer'
           type='button'
           onClick={(e) => {
            e.stopPropagation();
            toggle()
           }}
           >
           {isOpen ? <SidebarClose
            className='text-gray-200'
           size={24}
           /> :<SidebarOpen
           className='text-gray-200'
           size={24}
           />}
           </button>
        </div>
    );
}
