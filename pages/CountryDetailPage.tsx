import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend } from 'recharts';
import { useFilteredData } from '../hooks/useFilteredData';
import KpiCard from '../components/KpiCard';
import ChartCard from '../components/ChartCard';
import StudentTable from '../components/StudentTable';

const CHART_COLORS = ['#8E24AA', '#D81B60', '#1E88E5', '#43A047', '#FB8C00', '#00897B'];

const CountryDetailPage: React.FC = () => {
    const { countryName } = useParams<{ countryName: string }>();
    const allFilteredStudents = useFilteredData();
    const [searchTerm, setSearchTerm] = useState('');
    const [universityFilter, setUniversityFilter] = useState<string | null>(null);

    const studentsInCountry = useMemo(() => {
        return allFilteredStudents.filter(s => s.destination.country === countryName);
    }, [allFilteredStudents, countryName]);

    const displayedStudents = useMemo(() => {
        let students = studentsInCountry;

        if (universityFilter) {
            students = students.filter(student => student.destination.university === universityFilter);
        }

        if (!searchTerm) return students;

        const lowerCaseSearchTerm = searchTerm.toLowerCase();
        return students.filter(student =>
            student.fullName.toLowerCase().includes(lowerCaseSearchTerm) ||
            student.destination.university.toLowerCase().includes(lowerCaseSearchTerm) ||
            student.destination.course.toLowerCase().includes(lowerCaseSearchTerm) ||
            student.destination.city.toLowerCase().includes(lowerCaseSearchTerm) ||
            student.homeCity.toLowerCase().includes(lowerCaseSearchTerm)
        );
    }, [studentsInCountry, searchTerm, universityFilter]);

    const kpiData = useMemo(() => {
        const universities = new Set(studentsInCountry.map(s => s.destination.university));
        const states = studentsInCountry.reduce<Record<string, number>>((acc, s) => {
            acc[s.destination.state] = (acc[s.destination.state] || 0) + 1;
            return acc;
        }, {});

        const mostPopularState = Object.entries(states).sort((a, b) => (b[1] as number) - (a[1] as number))[0]?.[0] || 'N/A';

        return {
            totalStudents: studentsInCountry.length,
            universities: universities.size,
            mostPopularState,
        };
    }, [studentsInCountry]);

    const universityData = useMemo(() => {
        const counts = studentsInCountry.reduce<Record<string, number>>((acc, student) => {
            acc[student.destination.university] = (acc[student.destination.university] || 0) + 1;
            return acc;
        }, {});
        return Object.entries(counts).map(([name, value]) => ({ name, students: value as number })).sort((a, b) => b.students - a.students);
    }, [studentsInCountry]);

    const courseData = useMemo(() => {
        const counts = studentsInCountry.reduce<Record<string, number>>((acc, student) => {
            acc[student.destination.course] = (acc[student.destination.course] || 0) + 1;
            return acc;
        }, {});

        const sortedCourses = Object.entries(counts).map(([name, value]) => ({ name, value: value as number })).sort((a, b) => b.value - a.value);

        if (sortedCourses.length <= 5) return sortedCourses;

        const top4 = sortedCourses.slice(0, 4);
        const othersValue = sortedCourses.slice(4).reduce((acc, course) => acc + course.value, 0);
        return [...top4, { name: 'Others', value: othersValue }];
    }, [studentsInCountry]);

    const handleUniversityClick = (data: any) => {
        if (data && data.name) {
            setUniversityFilter(data.name);
        }
    };

    if (!countryName) return <div>Country not found.</div>;

    return (
        <div className="space-y-8">
            <div className="flex items-center text-sm text-gray-500">
                <Link to="/" className="hover:underline">Home</Link>
                <span className="material-symbols-outlined text-sm mx-1">chevron_right</span>
                <span className="font-medium text-gray-700">{countryName} Dashboard</span>
            </div>

            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <h2 className="text-3xl font-bold text-gray-800">{countryName}</h2>
                <div className="flex space-x-2">
                    <button className="flex items-center space-x-1 px-4 py-2 text-sm bg-white border border-gray-300 rounded-full hover:bg-gray-100">
                        <span className="material-symbols-outlined text-base">campaign</span>
                        <span>Send Notification</span>
                    </button>
                    <button className="flex items-center space-x-1 px-4 py-2 text-sm bg-[#1A73E8] text-white rounded-full hover:bg-[#155ab6]">
                        <span className="material-symbols-outlined text-base">add</span>
                        <span>Create Event</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <KpiCard icon="groups" value={kpiData.totalStudents} label={`Students in ${countryName}`} color="#1A73E8" />
                <KpiCard icon="school" value={kpiData.universities} label="Universities" color="#00897B" />
                <KpiCard icon="location_city" value={kpiData.mostPopularState} label="Most Popular State" color="#FB8C00" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <ChartCard title="University Distribution">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={universityData} layout="vertical" margin={{ top: 5, right: 30, left: 30, bottom: 5 }}>
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" width={220} tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                            <Tooltip cursor={{ fill: '#f1f1f1' }} />
                            <Bar dataKey="students" fill="#8E24AA" barSize={20} radius={[0, 10, 10, 0]} onClick={handleUniversityClick}>
                                {universityData.map((_, index) => (
                                    <Cell key={`cell-${index}`} cursor="pointer" fill="#8E24AA" />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>
                <ChartCard title={`Popular Courses in ${countryName}`}>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie data={courseData} dataKey="value" nameKey="name" cx="40%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5}>
                                {courseData.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend layout="vertical" verticalAlign="middle" align="right" iconSize={10} wrapperStyle={{ fontSize: '12px', paddingLeft: '10px' }} />
                        </PieChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>

            {universityFilter && (
                <div className="flex items-center justify-start gap-2 -mb-4">
                    <span className="text-sm font-medium">Filtered by:</span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                        {universityFilter}
                        <button onClick={() => setUniversityFilter(null)} className="ml-2 -mr-1 p-0.5 rounded-full hover:bg-purple-200">
                            <span className="material-symbols-outlined text-sm">close</span>
                        </button>
                    </span>
                </div>
            )}

            <StudentTable students={displayedStudents} title={`Students in ${countryName}`} searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        </div>
    );
};

export default CountryDetailPage;
