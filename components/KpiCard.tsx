
import React from 'react';

interface KpiCardProps {
    icon: string;
    value: string | number;
    label: string;
    color: string;
}

const KpiCard: React.FC<KpiCardProps> = ({ icon, value, label, color }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-4">
            <div className={`p-3 rounded-full`} style={{ backgroundColor: color + '1A' }}>
                <span className="material-symbols-outlined text-3xl" style={{ color: color }}>{icon}</span>
            </div>
            <div>
                <p className="text-3xl font-bold text-gray-800">{value}</p>
                <p className="text-gray-500">{label}</p>
            </div>
        </div>
    );
};

export default KpiCard;
