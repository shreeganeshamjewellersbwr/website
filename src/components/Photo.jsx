import React from 'react';

/* a photo, or the SGJ mark on navy while the shop has none yet */
export default function Photo({ src, alt, label, className = '', imgClass = '' }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={`block w-full object-cover ${className} ${imgClass}`} />;
  return (
    <div className={`flex w-full flex-col items-center justify-center gap-2 bg-navy p-4 text-center ${className}`} role="img" aria-label={alt}>
      <img src="/brand/sgj-mark.png" alt="" className="w-[30%] max-w-24 opacity-90" />
      {label && (
        <span lang="hi" className="text-[13px] text-mist sm:text-[14px]">
          {label}
        </span>
      )}
    </div>
  );
}
