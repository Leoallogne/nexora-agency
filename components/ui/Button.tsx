'use client';

import React, { useState } from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
    className?: string;
    href?: string;
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    children,
    className = '',
    href,
    ...props
}) => {
    const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);

    const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-purple disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group';

    const variants = {
        primary: 'bg-gradient-to-r from-primary-purple to-primary-blue text-white hover:shadow-glow-md hover:scale-105 hover:-translate-y-1 active:scale-95',
        secondary: 'bg-primary-cyan text-dark-jet hover:shadow-glow-cyan hover:brightness-110 hover:scale-105 active:scale-95',
        outline: 'border-2 border-primary-purple text-primary-purple hover:bg-primary-purple hover:text-white hover:scale-105 active:scale-95',
        ghost: 'text-primary-blue hover:bg-primary-blue/10 hover:text-primary-cyan hover:scale-105 active:scale-95',
    };

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
    };

    const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const id = Date.now();

        setRipples(prev => [...prev, { x, y, id }]);
        setTimeout(() => {
            setRipples(prev => prev.filter(ripple => ripple.id !== id));
        }, 600);

        if (props.onClick) {
            props.onClick(e);
        }
    };

    if (href) {
        return (
            <a href={href} className={classes}>
                <span className="relative z-10">{children}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-cyan to-primary-purple opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            </a>
        );
    }

    return (
        <button className={classes} {...props} onClick={handleClick}>
            <span className="relative z-10">{children}</span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary-cyan to-primary-purple opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            {ripples.map(ripple => (
                <span
                    key={ripple.id}
                    className="absolute bg-white/30 rounded-full animate-ping"
                    style={{
                        left: ripple.x,
                        top: ripple.y,
                        width: 20,
                        height: 20,
                        transform: 'translate(-50%, -50%)',
                    }}
                />
            ))}
        </button>
    );
};
