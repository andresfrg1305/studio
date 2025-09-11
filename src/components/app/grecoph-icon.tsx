
import React from 'react';

export const GrecophIcon = ({ className }: { className?: string }) => (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className || "h-6 w-6 text-primary"}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <title>Grecoph Logo</title>
      <path d="M4 21V3a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v18" />
      <path d="M9 15V9h4.5a2.5 2.5 0 1 1 0 5H9" />
      <path d="m9 15 2 2 4-4" />
    </svg>
);
