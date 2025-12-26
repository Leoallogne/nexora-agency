import React from 'react';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'primary' | 'blue' | 'cyan' | 'outline';
    className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
    children,
    variant = 'primary',
    className = '',
}) => {
    const variants = {
        primary: 'bg-primary-purple/20 text-primary-purple border border-primary-purple/30',
        blue: 'bg-primary-blue/20 text-primary-blue border border-primary-blue/30',
        cyan: 'bg-primary-cyan/20 text-primary-cyan border border-primary-cyan/30',
        outline: 'border border-light-soft/30 text-light-soft/80',
    };

    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
            {children}
        </span>
    );
};
