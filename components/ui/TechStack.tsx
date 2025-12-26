'use client';

import React from 'react';
import {
    SiNextdotjs,
    SiReact,
    SiTypescript,
    SiTailwindcss,
    SiNodedotjs,
    SiVercel,
    SiMongodb,
    SiPostgresql,
    SiAmazon,
    SiDocker,
    SiFigma,
    SiStripe
} from 'react-icons/si';

export const TechStack = () => {
    const technologies = [
        { Icon: SiNextdotjs, name: 'Next.js', color: '#000000' },
        { Icon: SiReact, name: 'React', color: '#61DAFB' },
        { Icon: SiTypescript, name: 'TypeScript', color: '#3178C6' },
        { Icon: SiTailwindcss, name: 'Tailwind', color: '#06B6D4' },
        { Icon: SiNodedotjs, name: 'Node.js', color: '#339933' },
        { Icon: SiVercel, name: 'Vercel', color: '#000000' },
        { Icon: SiPostgresql, name: 'PostgreSQL', color: '#4169E1' },
        { Icon: SiMongodb, name: 'MongoDB', color: '#47A248' },
        { Icon: SiAmazon, name: 'AWS', color: '#FF9900' },
        { Icon: SiDocker, name: 'Docker', color: '#2496ED' },
        { Icon: SiFigma, name: 'Figma', color: '#F24E1E' },
        { Icon: SiStripe, name: 'Stripe', color: '#008CDD' },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {technologies.map(({ Icon, name, color }, index) => (
                <div
                    key={name}
                    className="flex flex-col items-center gap-3 group"
                    style={{ animationDelay: `${index * 0.1}s` }}
                >
                    <div className="relative">
                        <div
                            className="absolute inset-0 rounded-lg blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300"
                            style={{ backgroundColor: color }}
                        />
                        <div className="relative p-4 rounded-lg glass group-hover:scale-110 transition-all duration-300">
                            <Icon
                                className="w-12 h-12 transition-colors duration-300"
                                style={{ color: 'currentColor' }}
                            />
                        </div>
                    </div>
                    <span className="text-sm text-light-soft/60 group-hover:text-light-soft transition-colors">
                        {name}
                    </span>
                </div>
            ))}
        </div>
    );
};
