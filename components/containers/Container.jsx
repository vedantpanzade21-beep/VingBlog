import React from 'react';

const Container = ({children}) => {
    return (
        <div className="w-full min-w-0">
            {children}
        </div>
    );
}

export default Container;
