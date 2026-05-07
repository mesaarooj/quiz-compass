'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export interface IImage {
  src: string;
  alt?: string;
  width?: number;
  loading?: 'lazy' | 'eager' | undefined;
  height?: number;
  className?: string;
}

const CustomImage = ({
  src,
  alt = 'Image Placeholder',
  width = 200,
  height = 200,
  loading = 'lazy',
  className = '',
  ...rest
}: IImage) => {
  const [image, setImage] = useState('/images/default.svg');

  useEffect(() => {
    if (!src) return;

    setImage(src);
  }, [src]);

  return (
    <Image
      src={image}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      className={className}
      onError={() => setImage('/images/default.svg')}
      {...rest}
    />
  );
};

export default CustomImage;
