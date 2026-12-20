import React from 'react';

const Logo = ({
    className = ''
}) => {
    return (
        <div className='flex items-center'>
            <img src='vblog.png' alt='Logo' 
            className='h-18 w-18 cursor-pointer'
            />
            <p className= {`text-3xl font-bold ${className}`}
            >VinGBlog</p>
        </div>
    );
}

export default Logo;
