
import React from 'react';

function SelectA({
    options,
    label,
    className = "",
    ...props
}, ref) {

    const id = React.useId();

    return (
        <div className="w-full min-w-0 space-y-2">

            {label && (
                <label
                    htmlFor={id}
                    className="
                        block
                        text-sm font-semibold
                        text-gray-700 dark:text-gray-200
                    "
                >
                    {label}
                </label>
            )}

            <select
                id={id}
                ref={ref}
                className={`
                    block w-full min-w-0
                    rounded-xl
                    border border-gray-300 dark:border-zinc-700
                    bg-gray-50 dark:bg-zinc-800
                    px-4 py-3
                    text-sm font-medium
                    text-gray-800 dark:text-gray-100
                    outline-none
                    transition-all duration-200
                    hover:border-[var(--accent-color)]
                    focus:border-[var(--accent-color)]
                    focus:ring-2
                    focus:ring-[var(--accent-color)]/20
                    ${className}
                `}
                {...props}
            >
                {options?.map((option) => (
                    <option
                        key={option}
                        value={option}
                    >
                        {option}
                    </option>
                ))}
            </select>

        </div>
    );
}

export default React.forwardRef(SelectA);
