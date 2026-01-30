import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export default function ImageWithFallback({ src, alt, className, ...props }) {
    const [error, setError] = useState(false);

    if (error || !src) {
        return (
            <div className={twMerge("bg-gray-100 flex items-center justify-center text-gray-400", className)} {...props}>
                <ImageOff size={24} />
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            className={className}
            onError={() => setError(true)}
            {...props}
        />
    );
}
