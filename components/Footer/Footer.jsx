import React from 'react';

const Footer = () => {
    return (
        <div className='h-30  accent-bg  flex items-baseline-last justify-center '>
            <p className='text-gray-300 dark:text-white font-bold mb-1.5'>© {new Date().getFullYear()} VingBlog. All rights reserved.</p>
        </div>
    );
}

export default Footer;
