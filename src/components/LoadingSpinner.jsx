/**
 * Loading Spinner Component
 * Displays animated loading indicator
 */
export default function LoadingSpinner({ size = 'md', color = 'orange' }) {
    const sizeClasses = {
        sm: 'w-4 h-4 border-2',
        md: 'w-8 h-8 border-3',
        lg: 'w-12 h-12 border-4'
    };

    const colorClasses = {
        orange: 'border-orange-500 border-t-transparent',
        gray: 'border-gray-500 border-t-transparent',
        white: 'border-white border-t-transparent'
    };

    return (
        <div className="flex items-center justify-center">
            <div
                className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full animate-spin`}
            />
        </div>
    );
}
