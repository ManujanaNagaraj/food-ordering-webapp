/**
 * Input Component
 * Reusable form input with error handling
 */
export default function Input({
    label,
    type = 'text',
    placeholder = '',
    value,
    onChange,
    error = null,
    required = false,
    disabled = false,
    helperText = null,
    ...props
}) {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <input
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
                className={`
          w-full px-4 py-2.5 rounded-lg border transition-all
          ${error
                        ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                        : 'border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200'
                    }
          ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
          outline-none text-gray-900 placeholder-gray-400
        `}
                {...props}
            />
            {error && (
                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <span>⚠</span>
                    {error}
                </p>
            )}
            {helperText && !error && (
                <p className="text-gray-500 text-sm mt-1">{helperText}</p>
            )}
        </div>
    );
}
