'use client';

import React, { useRef, useState } from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    variant?: 'glass' | 'dark' | 'gradient';
    hover?: boolean;
}

export const Card: React.FC<CardProps> = ({
    children,
    className = '',
    variant = 'glass',
    hover = true,
}) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [transform, setTransform] = useState('');

    const variants = {
        glass: 'glass',
        dark: 'glass-dark',
        gradient: 'bg-gradient-to-br from-primary-purple/20 to-primary-cyan/20 border border-primary-blue/30',
    };

    const hoverClass = hover ? 'card-hover' : '';

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!hover || !cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
    };

    const handleMouseLeave = () => {
        setTransform('');
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`rounded-xl p-6 ${variants[variant]} ${hoverClass} ${className} transition-all duration-300`}
            style={{ transform }}
        >
            {children}
        </div>
    );
};
