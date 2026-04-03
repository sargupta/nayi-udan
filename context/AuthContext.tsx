
import React, { createContext, useState, useMemo, useContext, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { User, UserRole } from '../types';

interface AuthContextType {
    currentUser: User | null;
    availableUsers: User[];
    setCurrentUser: (user: User) => void;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [availableUsers, setAvailableUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const snapshot = await getDocs(collection(db, 'users'));
                const users: User[] = snapshot.docs.map(doc => doc.data() as User);
                setAvailableUsers(users);
                // Default to first national-level user
                const national = users.find(u => u.role === UserRole.NATIONAL);
                setCurrentUser(national || users[0] || null);
            } catch (error) {
                console.error('Error fetching users:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    const value = useMemo(() => ({
        currentUser,
        availableUsers,
        setCurrentUser,
        loading,
    }), [currentUser, availableUsers, loading]);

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
