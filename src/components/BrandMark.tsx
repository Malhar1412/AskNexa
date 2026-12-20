interface BrandMarkProps {
  onClick?: () => void;
}

export function BrandMark({ onClick }: BrandMarkProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2.5 shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
    >
      <svg
        className="w-8 h-8 shrink-0"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="36" height="36" rx="10" fill="url(#asknexa-grad)" />
        <path
          d="M10 10C10 8.89543 10.8954 8 12 8H24C25.1046 8 26 8.89543 26 10V21C26 22.1046 25.1046 23 24 23H16L11.5 27V23H12C10.8954 23 10 22.1046 10 21V10Z"
          fill="white"
          fillOpacity="0.18"
        />
        <path
          d="M18 10.5L12.5 23.5H15.2L16.3 20.6H19.7L20.8 23.5H23.5L18 10.5ZM17.1 18.3L18 15.6L18.9 18.3H17.1Z"
          fill="white"
        />
        <path
          d="M26.5 7.5L27.2 9.3L29 10L27.2 10.7L26.5 12.5L25.8 10.7L24 10L25.8 9.3L26.5 7.5Z"
          fill="#E0E7FF"
        />
        <defs>
          <linearGradient
            id="asknexa-grad"
            x1="0"
            y1="0"
            x2="36"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#4648D4" />
            <stop offset="1" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
      </svg>
      <span className="font-headline text-title-lg text-light-on-surface whitespace-nowrap">
        AskNexa AI
      </span>
    </button>
  );
}
