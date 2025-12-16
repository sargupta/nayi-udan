
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { students as initialStudents } from '../data/newStudentData';
import { Student, CommunicationItem } from '../types';

interface DataContextType {
    students: Student[];
    communications: CommunicationItem[];
    addStudent: (student: Student) => void;
    addCommunication: (comm: CommunicationItem) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const initialCommunications: CommunicationItem[] = [
    {
        id: 1,
        title: "Pre-departure orientation",
        date: "Aug 15",
        desc: "Mandatory session for all USA-bound students. Check email for Zoom link.",
        type: "EVENT",
        icon: "event",
        iconBg: "bg-purple-100 text-purple-600",
        tagStyle: "text-purple-600 bg-purple-50 border-purple-100"
    },
    {
        id: 2,
        title: "Visa Guidance Uploaded",
        date: "Yesterday",
        desc: "New document available in the resources section covering F1 visa interview questions.",
        type: "ANNOUNCEMENT",
        icon: "campaign",
        iconBg: "bg-blue-100 text-blue-600",
        tagStyle: "text-blue-600 bg-blue-50 border-blue-100"
    },
    {
        id: 3,
        title: "Welcome Session 2025",
        date: "TBD",
        desc: "Join us for a virtual meet and greet with alumni and seniors.",
        type: "ACTIVITY",
        icon: "celebration",
        iconBg: "bg-green-100 text-green-600",
        tagStyle: "text-green-600 bg-green-50 border-green-100"
    },
    {
        id: 4,
        title: "Tuition Fee Deadline",
        date: "Aug 20",
        desc: "Reminder to clear pending dues for the Fall 2025 semester.",
        type: "URGENT",
        icon: "warning",
        iconBg: "bg-red-100 text-red-600",
        tagStyle: "text-red-600 bg-red-50 border-red-100"
    }
];

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [students, setStudents] = useState<Student[]>(initialStudents);
    const [communications, setCommunications] = useState<CommunicationItem[]>(initialCommunications);

    const addStudent = (student: Student) => {
        setStudents(prev => [student, ...prev]);
    };

    const addCommunication = (comm: CommunicationItem) => {
        setCommunications(prev => [comm, ...prev]);
    };

    return (
        <DataContext.Provider value={{ students, communications, addStudent, addCommunication }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};
