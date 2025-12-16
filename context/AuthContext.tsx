
import React, { createContext, useState, useMemo, useContext } from 'react';
import { User, UserRole } from '../types';

// Adapting users to match the "InCharge" fields in the provided data
const users: User[] = [
    // National Level (Sees everything)
    { id: 'nat-1', name: 'Sanjay Sharma', role: UserRole.NATIONAL },
    
    // InCharges mapped as local coordinators (Prakhand/Prant level)
    // We map them to specific roles so we can test filtering by Name matching InCharge
    { id: 'ic-1', name: 'Mala ji', role: UserRole.PRAKHAND, prakhand: 'Bangalore South', prant: 'Karnataka', vibhaag: 'Bangalore' },
    { id: 'ic-2', name: 'Hamsa ji', role: UserRole.PRAKHAND, prakhand: 'Vijayawada', prant: 'Andhra Pradesh', vibhaag: 'Andhra' },
    { id: 'ic-3', name: 'Shilpa ji', role: UserRole.PRAKHAND, prakhand: 'Bangalore Central', prant: 'Karnataka', vibhaag: 'Bangalore' },
    { id: 'ic-4', name: 'Bhakthi ji', role: UserRole.PRAKHAND, prakhand: 'Gulbarga', prant: 'Karnataka', vibhaag: 'North Karnataka' },
    { id: 'ic-5', name: 'Srilakshmi ji', role: UserRole.PRAKHAND, prakhand: 'Bangalore North', prant: 'Karnataka', vibhaag: 'Bangalore' },
    { id: 'ic-6', name: 'Ravi ji', role: UserRole.PRAKHAND, prakhand: 'Rajajinagar', prant: 'Karnataka', vibhaag: 'Bangalore' },
    { id: 'ic-7', name: 'Yogesh Singla', role: UserRole.PRAKHAND, prakhand: 'Sahakara Nagar', prant: 'Karnataka', vibhaag: 'Bangalore' },
    { id: 'ic-8', name: 'Rajeev Raghunath', role: UserRole.PRAKHAND, prakhand: 'Jayanagar', prant: 'Karnataka', vibhaag: 'Bangalore' },
    { id: 'ic-9', name: 'Shivanna ji', role: UserRole.PRAKHAND, prakhand: 'Yelahanka', prant: 'Karnataka', vibhaag: 'Bangalore' },
];

interface AuthContextType {
    currentUser: User;
    availableUsers: User[];
    setCurrentUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<User>(users[0]); // Default to National Pramukh

    const value = useMemo(() => ({
        currentUser,
        availableUsers: users,
        setCurrentUser
    }), [currentUser]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
