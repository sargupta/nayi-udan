
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header: React.FC = () => {
    const { currentUser, availableUsers, setCurrentUser, loading } = useAuth();

    if (loading || !currentUser) {
        return (
            <header className="bg-white shadow-sm p-4 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                    <span className="material-symbols-outlined text-[#FF9933] text-3xl">school</span>
                    <h1 className="text-xl font-bold text-[#FF9933]">Nayi Udaan</h1>
                </div>
                <p className="text-sm text-gray-400">Loading...</p>
            </header>
        );
    }

    const handleUserChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedUser = availableUsers.find(u => u.id === event.target.value);
        if (selectedUser) {
            setCurrentUser(selectedUser);
        }
    };

    const navLinkClasses = "px-2 md:px-3 py-2 rounded-md text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors";
    const activeNavLinkClasses = "bg-orange-50 text-[#FF9933]";

    return (
        <header className="bg-white shadow-sm p-4 flex justify-between items-center">
            <div className="flex items-center space-x-2 md:space-x-4">
                <span className="material-symbols-outlined text-[#FF9933] text-3xl">school</span>
                <h1 className="text-xl font-bold text-[#FF9933] hidden sm:block">Nayi Udaan</h1>

                <nav className="flex items-center space-x-1 border-l border-gray-200 ml-2 pl-2">
                     <NavLink to="/" end className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`}>
                        Dashboard
                    </NavLink>
                    <NavLink to="/all-students" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`}>
                        Directory
                    </NavLink>
                </nav>

            </div>
            <div className="flex items-center space-x-2 md:space-x-4">
                <div className="relative hidden lg:block">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                    <input type="text" placeholder="Search..." className="pl-10 pr-4 py-2 rounded-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#FF9933]" />
                </div>
                <button className="p-2 rounded-full hover:bg-gray-100">
                    <span className="material-symbols-outlined text-gray-600">notifications</span>
                </button>
                <div className="flex items-center space-x-2">
                     <div className="w-10 h-10 rounded-full bg-[#FF9933] flex items-center justify-center text-white font-bold">
                        {currentUser.name.charAt(0)}
                    </div>
                    <div className="text-right hidden sm:block">
                       <select value={currentUser.id} onChange={handleUserChange} className="font-semibold text-gray-800 bg-transparent border-none focus:outline-none cursor-pointer max-w-[150px] truncate">
                          {availableUsers.map(user => (
                            <option key={user.id} value={user.id}>{user.name}</option>
                          ))}
                       </select>
                        <p className="text-sm text-gray-500">{currentUser.role}</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
