import React from 'react';
import SearchUI from './SearchComponent/searchUI';
import MenuComp from './MenuComp';
import SearchbtnIcon from './SearchIconbtn';
import { Logo } from './indexs';

export default function HomeHeader ({
    isOpen,
    onToggle
}) {
    return (
        <div className='h-20 w-full flex justify-center bg-gray-200 dark:bg-zinc-700 items-center '>
            <Logo 
            className='accent-text mr-11'
            />
            <SearchUI />
            <SearchbtnIcon />
            <MenuComp 
            isOpen={isOpen}
            onToggle={onToggle}
            />
        </div>
    );
}