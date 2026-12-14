import React from 'react';

export function getWinGoBallClass(num: number): string {
  if (num === 0) return 'wingo-ball-red-violet';
  if (num === 5) return 'wingo-ball-green-violet';
  return num % 2 === 0 ? 'wingo-ball-red' : 'wingo-ball-green';
}

export function getWinGoColorLabel(num: number): string {
  if (num === 0) return 'Red + Violet';
  if (num === 5) return 'Green + Violet';
  return num % 2 === 0 ? 'Red' : 'Green';
}

interface WinGoBallProps {
  num: number;
  size?: 'sm' | 'md' | 'lg';
}

const WinGoBall: React.FC<WinGoBallProps> = ({ num, size = 'md' }) => {
  const sizeClass =
    size === 'sm'
      ? 'w-8 h-8 text-xs'
      : size === 'lg'
      ? 'w-12 h-12 text-lg'
      : 'w-10 h-10 text-sm';

  return (
    <div
      title={`Number ${num} (${getWinGoColorLabel(num)})`}
      className={`wingo-ball ${getWinGoBallClass(num)} ${sizeClass} shrink-0`}
    >
      {num}
    </div>
  );
};

export default WinGoBall;
