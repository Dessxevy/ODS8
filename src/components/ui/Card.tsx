import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface CardProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  variant?: 'wine' | 'darkWine' | 'rose' | 'light' | 'dark';
  children?: ReactNode;
}

export default function Card({
  title,
  description,
  icon: Icon,
  variant = 'wine',
  children
}: CardProps) {

  const variantStyles = {
    wine: 'bg-[#A21942] text-white border-[#8A1639]',
    darkWine: 'bg-[#7A1332] bg-linear-to-br from-[#A21942] to-[#310311] border-[#5E0F27]',
    rose: 'bg-[#FCE7EF] text-[#A21942] border-[#F5B5C8]',
    light: 'bg-[#F8F4F5] text-[#1A1A1A] border-[#E7D9DE]',
    dark: 'bg-[#1A1A1A] text-white border-[#2A2A2A]'
  };

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className={`
        h-full
        flex flex-col
        p-6
        rounded-3xl
        border
        shadow-lg
        hover:shadow-2xl
        transition-all
        duration-300
        backdrop-blur-sm
        ${variantStyles[variant]}
      `}
    >

      {Icon && (
        <div
          className={`
            w-12 h-12
            rounded-2xl
            flex items-center justify-center
            mb-5
            shadow-md

            ${variant === 'light'
              ? 'bg-[#A21942]/10 text-[#A21942]'
              : variant === 'rose'
                ? 'bg-[#C62857]/10 text-[#C62857]'
                : variant === 'dark'
                  ? 'bg-white/10 text-white'
                  : 'bg-white/20 text-white'
            }
          `}
        >
          <Icon size={22} />
        </div>
      )}

      {/* conteúdo ocupa espaço flexível */}
      <div className="flex-1">
        <h3 className="text-2xl font-black mb-3 tracking-tight">
          {title}
        </h3>

        <p
          className={`
            text-sm
            leading-relaxed
            mb-4
            font-medium

            ${variant === 'light'
              ? 'text-slate-600'
              : variant === 'rose'
                ? 'text-[#7A1332]'
                : 'text-white/80'
            }
          `}
        >
          {description}
        </p>
      </div>

      {children}

    </motion.div>
  );
}