export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M18 2L31.5 9.8V25.2L18 33L4.5 25.2V9.8L18 2Z"
        fill="#FF9F1C"
      />
      <path
        d="M18 4.6L29.2 11.1V23.9L18 30.4L6.8 23.9V11.1L18 4.6Z"
        fill="#C25300"
      />
      <path
        d="M18 10C13.8 10 10.6 13.1 10.6 17.2C10.6 22.1 18 26.8 18 26.8C18 26.8 25.4 22.1 25.4 17.2C25.4 13.1 22.2 10 18 10Z"
        fill="#FFFFFF"
      />
      <circle cx="18" cy="17" r="3.1" fill="#FFB800" />
    </svg>
  );
}
