
import React from 'react';

interface ChartCardProps {
    title: string;
    children: React.ReactNode;
}

const ChartCard: React.FC<ChartCardProps> = ({ title, children }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-md h-full border border-gray-200/80">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">{title}</h3>
            <div className="h-96 w-full">
                {children}
            </div>
        </div>
    );
};

export default ChartCard;
