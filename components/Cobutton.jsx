import React from 'react';

function Cobutton({
    children,
    type = 'button',
    textColor = 'white',
    bgColor = 'accent-bg',
    className = "",
    ...props
}) {
    return (
       <button
       className={`${textColor} ${bgColor} ${className}`}
       {...props}
       type={type}
       >
        {children}
       </button>
    );
}

export default Cobutton;
