/**
 * Empty State Component
 * Displays a friendly message when no items are available
 */
export default function EmptyState({
    icon = '🍽️',
    title = 'No items found',
    message = 'Try adjusting your filters or search query',
    actionLabel = null,
    onAction = null
}) {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4">
            <div className="text-6xl mb-4">{icon}</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
            <p className="text-gray-500 text-center max-w-md mb-6">{message}</p>
            {actionLabel && onAction && (
                <button
                    onClick={onAction}
                    className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors font-medium"
                >
                    {actionLabel}
                </button>
            )}
        </div>
    );
}
