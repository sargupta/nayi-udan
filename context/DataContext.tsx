
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { collection, getDocs, query, where, addDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Student, CommunicationItem, User, UserRole } from '../types';
import { useAuth } from './AuthContext';

interface DataContextType {
    students: Student[];
    communications: CommunicationItem[];
    addStudent: (student: Omit<Student, 'id'>) => Promise<void>;
    loading: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

/**
 * Filters students client-side based on the current user's role and scope.
 * For destination-based roles, filters by continent/country/city.
 * For org-based roles, filters by vibhaag/prant/prakhand.
 * National role sees everything.
 */
function filterStudentsForUser(students: Student[], user: User): Student[] {
    switch (user.role) {
        case UserRole.NATIONAL:
            return students;

        case UserRole.DESTINATION_CONTINENT:
            return students.filter(s =>
                s.destination.continent === user.destinationScope?.continent
            );

        case UserRole.DESTINATION_COUNTRY:
            return students.filter(s =>
                s.destination.country === user.destinationScope?.country
            );

        case UserRole.DESTINATION_CITY:
            return students.filter(s =>
                s.destination.city === user.destinationScope?.city
            );

        case UserRole.VIBHAAG:
            return students.filter(s =>
                s.org.vibhaagId === user.orgScope?.vibhaagId
            );

        case UserRole.PRANT:
            return students.filter(s =>
                s.org.prantId === user.orgScope?.prantId
            );

        case UserRole.PRAKHAND:
            return students.filter(s =>
                s.org.prakhandId === user.orgScope?.prakhandId
            );

        default:
            return [];
    }
}

/** Filter communications based on user scope */
function filterCommsForUser(comms: CommunicationItem[], user: User): CommunicationItem[] {
    return comms.filter(c => {
        if (c.scope.level === 'global') return true;

        if (c.scope.level === 'country' && user.destinationScope?.country) {
            return c.scope.targetId === user.destinationScope.country;
        }
        if (c.scope.level === 'vibhaag' && user.orgScope?.vibhaagId) {
            return c.scope.targetId === user.orgScope.vibhaagId;
        }
        // National sees everything
        if (user.role === UserRole.NATIONAL) return true;

        return false;
    });
}

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { currentUser } = useAuth();
    const [allStudents, setAllStudents] = useState<Student[]>([]);
    const [allComms, setAllComms] = useState<CommunicationItem[]>([]);
    const [loading, setLoading] = useState(true);

    // Fetch all data once, filter client-side based on user role
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [studentsSnap, commsSnap] = await Promise.all([
                    getDocs(collection(db, 'students')),
                    getDocs(collection(db, 'communications')),
                ]);

                setAllStudents(studentsSnap.docs.map(doc => doc.data() as Student));
                setAllComms(commsSnap.docs.map(doc => doc.data() as CommunicationItem));
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Derived filtered data based on current user
    const students = currentUser ? filterStudentsForUser(allStudents, currentUser) : [];
    const communications = currentUser ? filterCommsForUser(allComms, currentUser) : [];

    const addStudent = async (student: Omit<Student, 'id'>) => {
        const docRef = await addDoc(collection(db, 'students'), student);
        const newStudent = { ...student, id: docRef.id } as Student;
        setAllStudents(prev => [newStudent, ...prev]);
    };

    return (
        <DataContext.Provider value={{ students, communications, addStudent, loading }}>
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
