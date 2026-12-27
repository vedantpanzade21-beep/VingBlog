
const Logo = ({ className = '' }) => {
    return (
        <div className="flex items-center gap-2.5 cursor-pointer select-none">
            <img
                src="/VingBlog Logo.png"
                alt="VingBlog Logo"
                className="h-9 w-9 sm:h-11 sm:w-11 object-contain shrink-0"
                draggable="false"
            />

            <p
                className={`
                    text-lg sm:text-2xl font-extrabold tracking-tight
                    transition-colors duration-200
                    ${className}
                `}
            >
                VingBlog
            </p>
        </div>
    );
};

export default Logo;
