
import React from 'react';

interface HabitRingProps {
  progress: number; // 0 to 1
  size?: number;
  color?: string;
}

const HabitRing: React.FC<HabitRingProps> = ({ progress, size = 60, color = '#F472B6' }) => {
  const radius = (size - 10) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - progress * circumference;

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="#E5E7EB"
        strokeWidth="4"
        fill="transparent"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke={color}
        strokeWidth="5"
        fill="transparent"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        className="transition-all duration-500 ease-in-out"
      />
    </svg>
  );
};

export default HabitRing;
