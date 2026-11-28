import React from 'react';

export default function SchoolCrest({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer golden radiating lotus/sun petals */}
      <g fill="#C89D24">
        {Array.from({ length: 16 }).map((_, i) => (
          <path
            key={i}
            d="M32 3L35.2 13.5L32 16.5L28.8 13.5L32 3Z"
            transform={`rotate(${i * 22.5} 32 32)`}
          />
        ))}
      </g>
      {/* Inner sun ring */}
      <circle cx="32" cy="32" r="16.5" fill="#FBF8EE" stroke="#C89D24" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="13" fill="none" stroke="#D9B13B" strokeWidth="1" />
      {/* Classic Gyan Vihar open book & rising flame/bird inside crest */}
      <path
        d="M23 33.5C26 32 29 32.5 32 34.8C35 32.5 38 32 41 33.5V40C38 38.6 35 39 32 41C29 39 26 38.6 23 40V33.5Z"
        fill="#C89D24"
      />
      <path
        d="M32 21C34.2 24.5 35 27.5 32 30.8C29 27.5 29.8 24.5 32 21Z"
        fill="#C89D24"
      />
      <path
        d="M24.5 26.5C27 25 29.5 25.8 32 28.2C34.5 25.8 37 25 39.5 26.5C37 26.5 34.4 27.8 32 30C29.6 27.8 27 26.5 24.5 26.5Z"
        fill="#1D358F"
      />
    </svg>
  );
}
