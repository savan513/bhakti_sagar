interface CategoryIconProps {
  icon: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizeClasses = {
  sm: 'w-4 h-4 text-sm',
  md: 'w-6 h-6 text-base',
  lg: 'w-8 h-8 text-lg',
  xl: 'w-10 h-10 text-xl'
};

export default function CategoryIcon({ 
  icon, 
  alt = 'Category Icon', 
  size = 'md',
  className = '' 
}: CategoryIconProps) {
  const isUrl = icon && (icon.startsWith('http') || icon.startsWith('https'));
  const sizeClass = sizeClasses[size];

  if (isUrl) {
    return (
      <img 
        src={icon} 
        alt={alt}
        className={`${sizeClass} object-cover rounded ${className}`}
      />
    );
  }

  return (
    <span className={`${sizeClass} flex items-center justify-center ${className}`}>
      {icon}
    </span>
  );
} 