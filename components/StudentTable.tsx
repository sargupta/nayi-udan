import React from 'react';
import { Link } from 'react-router-dom';
import { Student } from '../types';

interface StudentTableProps {
    students: Student[];
    title: string;
    searchTerm: string;
    onSearchChange: (term: string) => void;
}

const StudentTable: React.FC<StudentTableProps> = ({ students, title, searchTerm, onSearchChange }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md mt-8">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
                <div className="flex items-center space-x-2">
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-base">search</span>
                        <input
                            type="text"
                            placeholder="Search students..."
                            className="pl-8 pr-2 py-1 text-sm rounded-full border border-gray-300 focus:outline-none focus:ring-1 focus:ring-[#1A73E8]"
                            value={searchTerm}
                            onChange={(e) => onSearchChange(e.target.value)}
                        />
                    </div>
                    <button className="flex items-center space-x-1 px-3 py-1 text-sm border border-gray-300 rounded-full hover:bg-gray-100">
                        <span className="material-symbols-outlined text-base">filter_list</span>
                        <span>Filter</span>
                    </button>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="p-3 text-sm font-semibold text-gray-600">Student Name</th>
                            <th className="p-3 text-sm font-semibold text-gray-600">Home City, State</th>
                            <th className="p-3 text-sm font-semibold text-gray-600">Destination University</th>
                            <th className="p-3 text-sm font-semibold text-gray-600">Course Enrolled</th>
                            <th className="p-3 text-sm font-semibold text-gray-600 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.length > 0 ? (
                            students.map(student => (
                                <tr key={student.StudentID} className="border-b hover:bg-gray-50">
                                    <td className="p-3 text-sm text-gray-800">{student.FullName}</td>
                                    <td className="p-3 text-sm text-gray-600">{student.HomeCity}, {student.HomeState}</td>
                                    <td className="p-3 text-sm text-gray-600">{student.DestinationUniversity}</td>
                                    <td className="p-3 text-sm text-gray-600">{student.CourseEnrolled}</td>
                                    <td className="p-3 text-sm text-gray-600">
                                        <div className="flex items-center justify-center space-x-2">
                                            <button className="p-1 text-blue-600 hover:text-blue-800" title="Email">
                                                <span className="material-symbols-outlined text-base">email</span>
                                            </button>
                                             <button className="p-1 text-green-600 hover:text-green-800" title="Call">
                                                <span className="material-symbols-outlined text-base">call</span>
                                            </button>
                                            <Link to={`/student/${student.StudentID}`} className="px-3 py-1 text-sm bg-[#1A73E8] text-white rounded-full hover:bg-[#155ab6]">View</Link>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                             <tr>
                                <td colSpan={5} className="text-center p-8 text-gray-500">
                                    <p className="font-medium">No students found</p>
                                    <p className="text-sm">Try adjusting your search.</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StudentTable;