'use client';
import Image, { StaticImageData } from 'next/image';
import { useEffect, useState } from 'react';
import emptyImg from '/public/images/empty.png';

export interface IImage {
  src: StaticImageData | string;
  alt?: string;
  width?: number;
  loading?: 'lazy' | 'eager' | undefined | null;
  height?: number;
  className?: string;
}

const PriorityImage = ({
  src,
  alt = 'Image Placeholder',
  width = 200,
  height = 200,
  className = '',
  loading = null,
  ...rest
}: IImage) => {
  const [image, setImage] = useState<StaticImageData | string>(emptyImg);

  useEffect(() => {
    if (!src) return;

    setImage(src);
  }, [src]);

  return image ? (
    <Image
      src={image}
      alt={alt}
      width={width}
      height={height}
      placeholder="empty"
      priority={loading ? false : true}
      className={className}
      onError={() => setImage(emptyImg)}
      {...rest}
    />
  ) : (
    <></>
  );
};

export default PriorityImage;
