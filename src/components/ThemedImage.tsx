import { useTheme } from '../theme';

interface ThemedImageProps {
  light: string;
  dark: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  eager?: boolean;
}

/** Renders only the illustration for the active theme to avoid double downloads. */
export function ThemedImage({
  light,
  dark,
  alt,
  className,
  width,
  height,
  eager = false,
}: ThemedImageProps) {
  const { resolved } = useTheme();

  return (
    <img
      src={resolved === 'dark' ? dark : light}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
      draggable={false}
    />
  );
}
