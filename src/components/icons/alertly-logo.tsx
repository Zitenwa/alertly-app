import type React from 'react';

const AlertlyLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 20"
    className="h-6 w-auto"
    {...props}
  >
    <text
      x="0"
      y="15"
      fontFamily="Inter, sans-serif"
      fontSize="16"
      fontWeight="bold"
      fill="currentColor"
      className="text-primary group-hover:text-primary-foreground dark:text-primary-foreground"
    >
      Alertly
    </text>
  </svg>
);

export default AlertlyLogo;
