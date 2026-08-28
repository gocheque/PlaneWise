type LogoProps = {
  className?: string;
  size?: number;
  title?: string;
};

/** Blue map-pin: top-down airliner (nose up) over a mountain silhouette. */
export function Logo({ className, size = 32, title = "PlaneWise" }: LogoProps) {
  const height = Math.round(size * 1.28);
  return (
    <svg
      className={className}
      width={size}
      height={height}
      viewBox="0 0 80 102"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
    >
      <path
        d="M40 3.2c-16.4 0-29.8 13.2-29.8 29.6 0 22.6 24.6 55.8 28.8 62.1a1.6 1.6 0 0 0 2 0c4.2-6.3 28.8-39.5 28.8-62.1C69.8 16.4 56.4 3.2 40 3.2Z"
        fill="#2F7BFF"
      />
      <path
        d="M13.8 55.2 29 35.6l8.6 11.2L40 30.8l9.2 15.8 8-12.8 9 21.4C61 70 48 88 40 98.6 32 88 19 70 13.8 55.2Z"
        fill="#1A66E8"
      />
      <g fill="#fff">
        <ellipse cx="40" cy="20.5" rx="3.1" ry="7.2" />
        <rect x="37" y="20" width="6" height="24" rx="3" />
        <path d="M16 33.2c12.2-3.4 18.4-5.6 24-6.6 5.6 1 11.8 3.2 24 6.6-8.8 3.2-16.6 4.6-24 4.6s-15.2-1.4-24-4.6Z" />
        <path d="M31.5 47.2 40 42.4l8.5 4.8L40 51.4z" />
      </g>
    </svg>
  );
}
