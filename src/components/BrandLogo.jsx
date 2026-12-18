import React from 'react';

export default function BrandLogo({ variant = 'dark', className = 'h-10 w-auto' }) {
  const src =
    variant === 'light'
      ? '/logo-costas-tech-light.svg'
      : '/logo-costas-tech-dark.svg';

  return (
    <img
      src={src}
      alt="Costas Tech"
      className={`${className} select-none`}
    />
  );
}
