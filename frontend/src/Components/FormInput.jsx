import React from "react";

/**
 * FormInput — reusable form input field with label, icon, error display,
 * and optional password toggle. Works with both controlled inputs
 * and react-hook-form's register.
 */
const FormInput = ({
  label,
  icon: Icon,
  type = "text",
  placeholder,
  error,
  showPassword,
  onTogglePassword,
  required = false,
  autoFocus = false,
  id,
  register,
  value,
  onChange,
  className = "",
}) => {
  const labelClass = "block text-sm font-medium text-gray-700 dark:text-dark-text mb-1.5";
  const errorClass = "text-red-500 text-xs mt-1 pl-1";
  const inputClass =
    "w-full pl-10 pr-4 py-2.5 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-xl text-gray-900 dark:text-dark-text placeholder-gray-400 dark:placeholder-dark-muted focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all duration-150";

  const inputProps = register
    ? { ...register }
    : { value, onChange };

  const inputType = type === "password" && showPassword ? "text" : type;

  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="relative">
        {Icon && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-dark-muted pointer-events-none">
            <Icon />
          </span>
        )}
        <input
          id={id}
          type={inputType}
          placeholder={placeholder}
          className={inputClass}
          required={required}
          autoFocus={autoFocus}
          {...inputProps}
        />
        {type === "password" && onTogglePassword && (
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-dark-text transition-colors p-1"
            onClick={onTogglePassword}
          >
            {showPassword ? (
              <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
            ) : (
              <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          </button>
        )}
      </div>
      {error && <p className={errorClass}>{error}</p>}
    </div>
  );
};

export default FormInput;
