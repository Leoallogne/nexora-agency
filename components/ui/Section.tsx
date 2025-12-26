import React from 'react';

interface SectionProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
}

export const Section: React.FC<SectionProps> = ({ children, className = '', id }) => {
    return (
        <section id={id} className={`section-padding ${className}`}>
            <div className="container-custom">
                {children}
            </div>
        </section>
    );
};
