import React from 'react';

interface AvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

// Simple hash function to get a consistent color from a string
const nameToColor = (name: string) => {
  let hash = 0;
  if (name.length === 0) return 'bg-gray-500';
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
    hash = hash & hash;
  }
  const colors = [
    'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-red-500',
    'bg-yellow-600', 'bg-indigo-500', 'bg-pink-500', 'bg-teal-500'
  ];
  const index = Math.abs(hash) % colors.length;
  return colors[index];
};

const getInitials = (name: string) => {
    if (!name) return '?';
    const names = name.split(' ');
    const initials = names.map(n => n.charAt(0)).join('').toUpperCase();
    return initials.length > 2 ? initials.substring(0, 2) : initials;
};

const Avatar: React.FC<AvatarProps> = ({ name, size = 'md' }) => {
  const initials = getInitials(name);
  const color = nameToColor(name);

  const sizeClasses = {
    sm: 'w-10 h-10 text-sm',
    md: 'w-16 h-16 text-xl',
    lg: 'w-24 h-24 text-3xl'
  };

  return (
    <div className={`rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold ${color} ${sizeClasses[size]}`}>
      <span>{initials}</span>
    </div>
  );
};

export default Avatar;
