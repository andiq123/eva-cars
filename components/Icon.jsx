import React from 'react';
const paths = {
  phone: 'M5 3h4l2 5-3 2q2 4 6 6l2-3 5 2v4q0 2-3 2C10 20 4 14 3 6q0-3 2-3Z',
  bag: 'M4 7h16l1 14H3L4 7Zm4 1V6a4 4 0 0 1 8 0v2',
  cube: 'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  back: 'M20 12H4m7-7-7 7 7 7',
  up: 'M5 19 19 5M6 5h13v13',
  orbit:
    'M7 8c-3 1-5 2-5 4 0 3 5 5 10 5s10-2 10-5c0-2-2-3-5-4M7 14l4 3-4 3M12 3v9',
  plus: 'M4 12h16M12 4v16',
  minus: 'M4 12h16',
  check: 'm4 12 5 5L20 6',
  closer: 'M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M6 10h8m-4-4v8',
  reset: 'M3 11a9 9 0 1 1 2 7M3 4v7h7',
  top: 'M4 4h16v16H4zM8 12h8M12 8v8',
  car: 'M3 17v-6l3-6h12l3 6v6ZM3 11h18M6 14h2m8 0h2M5 17v2m14-2v2',
  design:
    'M12 3a9 9 0 1 0 0 18q3 0 2-3t3-3q5 0 4-5a9 9 0 0 0-9-7ZM7 11h.5M10 7h.5M15 7h.5M17 11h.5',
  options: 'M3 7h6m4 0h8M3 17h10m4 0h4M9 5h4v4H9zM13 15h4v4h-4z',
  list: 'M6 3h12v18H6zM9 8h6m-6 4h6m-6 4h4',
  menu: 'M3 8h18M3 16h18',
  close: 'M5 5l14 14M19 5 5 19',
  shield: 'M12 2 4 5v6q0 7 8 11 8-4 8-11V5Zm-4 9 3 3 5-5',
  pin: 'M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12Zm3-12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  truck:
    'M2 17V5h13v12H9m-7 0h3m10-9h4l3 5v4h-2m-5 0h1m-7 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0m11 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  layers: 'M2 7l10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5',
};
export default function Icon({ name, size = 18 }) {
  return (
    <svg
      className="icon"
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
