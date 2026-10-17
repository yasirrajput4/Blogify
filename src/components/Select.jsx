import React, { useId } from "react";
import PropTypes from "prop-types";

const Select = React.forwardRef(function Select(
  { options, label, className = "", ...props },
  ref,
) {
  const id = useId();
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="block mb-1.5 pl-0.5 text-sm font-medium text-ink-soft"
        >
          {label}
        </label>
      )}
      <select
        {...props}
        id={id}
        ref={ref}
        className={`
          w-full px-3.5 py-2.5 rounded-md
          bg-white text-ink
          border border-rule
          outline-none cursor-pointer
          transition-colors duration-150
          focus:border-terracotta focus:ring-1 focus:ring-terracotta/30
          ${className}
        `}
      >
        {options?.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
});

Select.propTypes = {
  options: PropTypes.arrayOf(PropTypes.string),
  label: PropTypes.string,
  className: PropTypes.string,
};

export default Select;
