
import React from 'react';

interface CardProps {
    children: React.ReactNode;
    title: string;
    description: string;
}

const Card: React.FC<CardProps> = ({ children, title, description }) => {
    return (
        <div className="p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-sky-400">{title}</h2>
            <p className="text-slate-400 mt-1 mb-6">{description}</p>
            <div className="space-y-6">
                {children}
            </div>
        </div>
    );
};

export default Card;
