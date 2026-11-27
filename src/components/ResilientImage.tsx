import React, { useState } from 'react';
import { MaterialIcon } from './MaterialIcon';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackIcon = 'image',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-surface-container text-primary/80 ${className}`}
        role="img"
        aria-label={alt}
      >
        <MaterialIcon name={fallbackIcon} className="text-[22px]" />
        {fallbackLabel && (
          <span className="mt-1 text-[10px] font-label-caps uppercase tracking-wider text-secondary">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
