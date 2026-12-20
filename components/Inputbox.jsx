
import React from 'react';

const Inputbox = React.forwardRef(function InputBox(
  {
    label,
    className = '',
    type = 'text',
    ...props
  },
  ref
) {
  const id = React.useId();

  return (
    <div>
      {label && (
        <label htmlFor={id} className="block text-black dark:text-white">
          {label}
        </label>
      )}

      <input
        {...props}
        id={id}
        type={type}
        className={className}
        ref={ref}
      />
    </div>
  );
});

export default Inputbox;
