import type React from 'react';

// Placeholder data URI for an AI-generated logo (e.g., a 24x24 teal square with "AL")
// A real generated logo would be more sophisticated and might include the full "Alertly" text.
const aiGeneratedLogoDataUri =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cmVjdCB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9IiMwMDgwODAiLz48dGV4dCB4PSIzIiB5PSIxNyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEwIiBmaWxsPSJ3aGl0ZSI+QUw8L3RleHQ+PC9zdmc+';

interface AlertlyLogoProps {
  className?: string;
  alt?: string;
}

const AlertlyLogo: React.FC<AlertlyLogoProps> = ({
  className,
  alt = 'Alertly Logo',
  ...props // Pass through any other img attributes if needed
}) => (
  <img
    src={aiGeneratedLogoDataUri}
    alt={alt}
    className={className || 'h-6 w-auto'} // Default styling, can be overridden
    {...props}
  />
);

export default AlertlyLogo;
