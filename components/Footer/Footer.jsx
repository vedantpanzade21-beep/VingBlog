import React from 'react';

const Footer = () => {
    return (
        <div className="accent-bg flex items-center justify-center px-4 py-4 sm:py-5">
            <p className="text-center text-xs sm:text-sm font-bold text-gray-200 dark:text-white">
                © {new Date().getFullYear()} VingBlog. All rights reserved.
            </p>
        </div>
    );
}

export default Footer;
