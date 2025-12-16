
import React, { useState, useMemo, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useFilteredData } from '../hooks/useFilteredData';
import { Student } from '../types';
import Avatar from '../components/Avatar';

const FilterPill: React.FC<{ label: string; onClear: () => void;}> = ({ label, onClear }) => (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
        {label}
        <button onClick={onClear} className="ml-2 -mr-1 p-0.5 rounded-full hover:bg-blue-200">
            <span className="material-symbols-outlined text-sm">close</span>
        </button>
    </span>
);


const AllStudentsPage: React.FC = () => {
    const students = useFilteredData();
    const location = useLocation();
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState('');
    const [locationFilter, setLocationFilter] = useState('');
    const [courseFilter, setCourseFilter] = useState('');
    
    useEffect(() => {
        const navState = location.state as { locationFilter?: string; courseFilter?: string } | null;
        if (navState?.locationFilter) {
            setLocationFilter(navState.locationFilter);
            setCourseFilter(''); // Clear other filters
        }
        if (navState?.courseFilter) {
            setCourseFilter(navState.courseFilter);
            setLocationFilter(''); // Clear other filters
        }
    }, [location.state]);


    const uniqueLocations = useMemo(() => {
        const locations = new Set<string>();
        students.forEach(s => {
            if(s.HomeState) locations.add(s.HomeState);
            if(s.DestinationCountry) locations.add(s.DestinationCountry);
        });
        return Array.from(locations).sort();
    }, [students]);

    const filteredStudents = useMemo(() => {
        return students.filter(student => {
            const searchLower = searchTerm.toLowerCase();
            const matchesSearch = (
                student.FullName.toLowerCase().includes(searchLower) ||
                student.Email.toLowerCase().includes(searchLower) ||
                student.StudentID.toLowerCase().includes(searchLower) ||
                student.DestinationUniversity.toLowerCase().includes(searchLower)
            );

            const matchesLocation = (
                locationFilter === '' ||
                student.HomeState === locationFilter ||
                student.DestinationCountry === locationFilter
            );

            const matchesCourse = (
                courseFilter === '' ||
                student.CourseEnrolled === courseFilter
            );

            return matchesSearch && matchesLocation && matchesCourse;
        });
    }, [students, searchTerm, locationFilter, courseFilter]);
    
    const clearLocationFilter = () => {
        setLocationFilter('');
        navigate('/all-students', { replace: true, state: {} });
    };

    const clearCourseFilter = () => {
        setCourseFilter('');
        navigate('/all-students', { replace: true, state: {} });
    };

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Student Directory</h2>
            
            <div className="bg-white p-4 rounded-lg shadow-md space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative">
                         <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                        <input
                            type="text"
                            placeholder="Search by name, email, university..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1A73E8]"
                        />
                    </div>
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">public</span>
                        <select
                            value={locationFilter}
                            onChange={(e) => {
                                setLocationFilter(e.target.value);
                                if (courseFilter) clearCourseFilter();
                            }}
                            className="w-full pl-10 pr-10 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1A73E8] appearance-none bg-white"
                        >
                            <option value="">Filter by Location (All)</option>
                            {uniqueLocations.map(loc => (
                                <option key={loc} value={loc}>{loc}</option>
                            ))}
                        </select>
                         <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">expand_more</span>
                    </div>
                </div>
                 <div className="flex flex-wrap gap-2 items-center">
                    {(locationFilter || courseFilter) && <span className="text-sm font-medium">Active Filters:</span>}
                    {locationFilter && <FilterPill label={`Location: ${locationFilter}`} onClear={clearLocationFilter} />}
                    {courseFilter && <FilterPill label={`Course: ${courseFilter}`} onClear={clearCourseFilter} />}
                 </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="p-4 text-sm font-semibold text-gray-600 w-[25%]">Student</th>
                                <th className="p-4 text-sm font-semibold text-gray-600 w-[20%]">Parent</th>
                                <th className="p-4 text-sm font-semibold text-gray-600 w-[25%]">Previous Education</th>
                                <th className="p-4 text-sm font-semibold text-gray-600 w-[20%]">Destination</th>
                                <th className="p-4 text-sm font-semibold text-gray-600 text-center w-[10%]">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredStudents.map(student => (
                                <tr key={student.StudentID} className="hover:bg-gray-50">
                                    <td className="p-4 align-top">
                                        <div className="flex items-center space-x-3">
                                            <Avatar name={student.FullName} size="sm" />
                                            <div>
                                                <p className="font-semibold text-gray-800">{student.FullName}</p>
                                                <p className="text-sm text-gray-600 break-all">{student.Email}</p>
                                                <p className="text-sm text-gray-500">{student.Mobile}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4 align-top">
                                        <p className="font-semibold text-gray-800">{student.ParentName}</p>
                                        <p className="text-sm text-gray-600 break-all">{student.ParentEmail}</p>
                                        <p className="text-sm text-gray-500">{student.ParentMobile}</p>
                                    </td>
                                    <td className="p-4 align-top">
                                         <p className="font-semibold text-gray-800">{student.Qualification}</p>
                                         <p className="text-sm text-gray-600">{student.PreviousUniversity}</p>
                                        <p className="text-sm text-gray-500">{student.HomeCity}, {student.HomeState}</p>
                                    </td>
                                    <td className="p-4 align-top">
                                        <p className="font-semibold text-gray-800">{student.DestinationUniversity}</p>
                                        <p className="text-sm text-gray-600">{student.CourseEnrolled}</p>
                                        <p className="text-sm text-gray-500">{student.DestinationState}, {student.DestinationCountry}</p>
                                    </td>
                                    <td className="p-4 align-top text-center">
                                         <Link 
                                            to={`/student/${student.StudentID}`} 
                                            className="px-4 py-2 text-sm bg-[#1A73E8] text-white rounded-full hover:bg-[#155ab6] inline-block whitespace-nowrap"
                                        >
                                            View Profile
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 {filteredStudents.length === 0 && (
                    <div className="text-center p-8 text-gray-500">
                        <span className="material-symbols-outlined text-4xl mb-2">search_off</span>
                        <p className="font-medium">No students match</p>
                        <p className="text-sm">Try adjusting your search or filter criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AllStudentsPage;
