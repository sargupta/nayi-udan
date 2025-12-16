import React, { useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend } from 'recharts';
import { useNavigate } from 'react-router-dom';
import { useFilteredData } from '../hooks/useFilteredData';
import { useData } from '../context/DataContext';
import KpiCard from '../components/KpiCard';
import ChartCard from '../components/ChartCard';
import { Student } from '../types';

const CHART_COLORS = ['#00897B', '#FB8C00', '#8E24AA', '#D81B60', '#1E88E5', '#43A047'];

const HomeDashboard: React.FC = () => {
    const filteredStudents = useFilteredData();
    const { communications } = useData();
    const navigate = useNavigate();

    // Data Processing
    const countryData = useMemo(() => {
        const counts = filteredStudents.reduce((acc, student) => {
            // Normalize country names to ensure 'USA ' and 'USA' are treated the same
            const country = (student.DestinationCountry || 'Unknown').trim();
            // Skip invalid/empty country names if any
            if (!country) return acc;
            
            acc[country] = (acc[country] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        return Object.entries(counts)
            .map(([name, value]) => ({ name, students: value }))
            .sort((a, b) => b.students - a.students);
    }, [filteredStudents]);

    const kpiData = useMemo(() => {
        // Use the exact same logic as countryData to ensure counts match
        return {
            totalStudents: filteredStudents.length,
            // The length of the countryData array represents the unique, normalized countries
            destinationCountries: countryData.length, 
        };
    }, [filteredStudents, countryData]);
    
    const homeStateData = useMemo(() => {
        const counts = filteredStudents.reduce((acc, student) => {
            const state = (student.HomeState || 'Unknown').trim();
            if (!state) return acc;
            acc[state] = (acc[state] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts)
            .map(([name, value]) => ({ name, students: value }))
            .sort((a, b) => b.students - a.students);
    }, [filteredStudents]);

    const courseData = useMemo(() => {
        const counts = filteredStudents.reduce((acc, student) => {
            const course = (student.CourseEnrolled || 'Unknown').trim();
            acc[course] = (acc[course] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        
        const sortedCourses = Object.entries(counts).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);

        if (sortedCourses.length <= 6) {
            return sortedCourses;
        }

        const top5 = sortedCourses.slice(0, 5);
        const othersValue = sortedCourses.slice(5).reduce((acc, course) => acc + course.value, 0);
        return [...top5, { name: 'Others', value: othersValue }];

    }, [filteredStudents]);

    // Handlers
    const handleCountryBarClick = (data: any) => {
        if (data && data.name) {
            navigate(`/country/${data.name}`);
        }
    };
    
    const handleStateBarClick = (data: any) => {
        if (data && data.name) {
            navigate('/all-students', { state: { locationFilter: data.name } });
        }
    };

    const handlePieClick = (data: any) => {
        if (data && data.name && data.name !== 'Others') {
             navigate('/all-students', { state: { courseFilter: data.name } });
        }
    };

    return (
        <div className="space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KpiCard icon="groups" value={kpiData.totalStudents} label="Total Students" color="#1A73E8" />
                <KpiCard icon="public" value={kpiData.destinationCountries} label="Destination Countries" color="#00897B" />
                <KpiCard icon="event" value="3" label="Upcoming Events" color="#FB8C00" />
                <KpiCard icon="notifications_active" value="5" label="Unread Notifications" color="#D81B60" />
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <ChartCard title="Student Distribution - Global">
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={countryData} layout="vertical" margin={{ top: 5, right: 30, left: 30, bottom: 5 }}>
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" width={140} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                            <Tooltip cursor={{ fill: '#f1f1f1' }} />
                            <Bar dataKey="students" barSize={20} onClick={handleCountryBarClick} radius={[0, 10, 10, 0]}>
                                {countryData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} cursor="pointer" fill="#1A73E8" />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>
                <ChartCard title="Student Origins - India">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={homeStateData} layout="vertical" margin={{ top: 5, right: 30, left: 30, bottom: 5 }}>
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" width={130} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                            <Tooltip cursor={{ fill: '#f1f1f1' }} />
                            <Bar dataKey="students" barSize={20} radius={[0, 10, 10, 0]} onClick={handleStateBarClick}>
                                {homeStateData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill="#00897B" cursor="pointer" />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                 <ChartCard title="Popular Fields of Study">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie data={courseData} dataKey="value" nameKey="name" cx="40%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} onClick={handlePieClick}>
                                {courseData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} cursor={entry.name === 'Others' ? 'default' : 'pointer'}/>
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend layout="vertical" verticalAlign="middle" align="right" iconSize={10} wrapperStyle={{fontSize: '12px', paddingLeft: '10px'}}/>
                        </PieChart>
                    </ResponsiveContainer>
                </ChartCard>
                
                {/* Redesigned Communications Section */}
                <ChartCard title="Latest Communications">
                    <div className="flex flex-col h-full">
                        <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                            {communications.map((item) => (
                                <div key={item.id} className="flex items-start p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer group">
                                    <div className={`p-2 rounded-lg mr-3 flex-shrink-0 transition-colors ${item.iconBg} group-hover:opacity-80`}>
                                        <span className="material-symbols-outlined text-xl">{item.icon}</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start">
                                            <h4 className="text-sm font-semibold text-gray-800 truncate pr-2">{item.title}</h4>
                                            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full flex-shrink-0 whitespace-nowrap">{item.date}</span>
                                        </div>
                                        <p className="text-xs text-gray-600 mt-1 line-clamp-2">{item.desc}</p>
                                        <span className={`inline-block mt-2 text-[10px] font-medium px-2 py-0.5 rounded border ${item.tagStyle}`}>
                                            {item.type}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 pt-3 border-t border-gray-100 text-center">
                            <button className="text-sm text-[#1A73E8] font-medium hover:text-[#155ab6] flex items-center justify-center w-full transition-colors">
                                View All Communications
                                <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                </ChartCard>
            </div>
        </div>
    );
};

export default HomeDashboard;