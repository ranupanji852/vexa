import React from 'react';
import { VexaImage } from './VexaImage';

interface RibbonTitleProps {
  title: string;
  iconSrc?: string;
  iconNode?: React.ReactNode;
  variant?: 'banner' | 'slim';
  rightSlot?: React.ReactNode;
  className?: string;
}

export function RibbonTitle({
  title,
  iconSrc,
  iconNode,
  variant = 'banner',
  rightSlot,
  className = '',
}: RibbonTitleProps) {
  if (variant === 'slim') {
    return (
      <div
        className={`relative flex items-center w-full bg-no-repeat bg-[length:100%_100%] bg-right-top mb-4 h-11 rounded-sm px-4 sm:mb-5 sm:h-12 sm:px-6 ${className}`}
        style={{ backgroundImage: 'url(https://vexagame.com/ribbon.webp)' }}
      >
        {iconSrc && (
          <VexaImage
            src={iconSrc}
            alt=""
            className="mr-3 h-6 w-6 object-contain shrink-0"
          />
        )}
        {iconNode && <div className="mr-3 shrink-0">{iconNode}</div>}
        <h2 className="font-extrabold text-sm lg:text-xl text-white truncate">{title}</h2>
        {rightSlot && <div className="ml-auto flex items-center">{rightSlot}</div>}
      </div>
    );
  }

  return (
    <div
      className={`relative rounded-md flex items-center w-full h-11 lg:h-16 bg-no-repeat bg-[length:100%_100%] bg-right-top pr-3 ${className}`}
      style={{ backgroundImage: 'url(https://vexagame.com/ribbon-banner.webp)' }}
    >
      {iconSrc ? (
        <div className="overflow-hidden relative z-20 ml-3 lg:ml-4 w-7 h-9 lg:w-14 lg:h-16 shrink-0 flex items-center justify-center">
          <VexaImage
            src={iconSrc}
            alt={title}
            className="w-full h-full object-contain"
          />
        </div>
      ) : iconNode ? (
        <div className="relative z-20 ml-3 lg:ml-4 w-7 h-9 lg:w-14 lg:h-16 shrink-0 flex items-center justify-center">
          {iconNode}
        </div>
      ) : null}
      <h2 className="font-extrabold text-sm lg:text-xl ml-3 text-white whitespace-nowrap">
        {title}
      </h2>
      {rightSlot && <div className="ml-4 lg:ml-7 flex items-center">{rightSlot}</div>}
    </div>
  );
}
