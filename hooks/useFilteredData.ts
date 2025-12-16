
import { useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Student, UserRole } from '../types';

export const useFilteredData = (): Student[] => {
    const { currentUser } = useAuth();
    const { students } = useData();

    const filteredStudents = useMemo(() => {
        if (!currentUser) return [];

        switch (currentUser.role) {
            case UserRole.NATIONAL:
                return students;
            case UserRole.VIBHAAG:
                // Filter by Vibhaag OR if the student is directly assigned to this user
                return students.filter(s => s.Vibhaag === currentUser.vibhaag || s.InCharge === currentUser.name);
            case UserRole.PRANT:
                // Filter by Prant OR if the student is directly assigned to this user
                return students.filter(s => s.Prant === currentUser.prant || s.InCharge === currentUser.name);
            case UserRole.PRAKHAND:
                // Since the provided data has "Dummy Prakhand" for everyone, strictly filtering by 
                // hierarchy would return nothing or everything. 
                // We adapt here to filter by the 'InCharge' field matching the User's Name.
                return students.filter(s => 
                    s.Prakhand === currentUser.prakhand || 
                    s.InCharge === currentUser.name
                );
            default:
                return [];
        }
    }, [currentUser, students]);

    return filteredStudents;
};
