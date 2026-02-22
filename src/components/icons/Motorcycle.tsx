import { SVGProps } from 'react';

export function Motorcycle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="5.5" cy="17.5" r="2.5" />
      <circle cx="18.5" cy="17.5" r="2.5" />
      <path d="M12 6V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
      <path d="M12 17.5h-5l-2.2-6.6a1 1 0 0 1 .6-1.4l5.4-1.8a2 2 0 0 1 2.2.6l3 4" />
      <path d="m12 8 3 4h3" />
      <path d="M3 10h3" />
    </svg>
  );
}
