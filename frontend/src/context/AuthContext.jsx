import { createContext, useContext, useState } from 'react';
import {
    getCurrentDemoUser,
    setCurrentDemoUser,
    loginDemoUser,
    loginAsDemoRole,
    registerDemoUser,
    updateDemoUserProfile,
} from '../data/demoData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUserState] = useState(() => getCurrentDemoUser());
    const loading = false;

    const setUser = (updater) => {
        setUserState((prev) => {
            const next = typeof updater === 'function' ? updater(prev) : updater;
            setCurrentDemoUser(next);
            return next;
        });
    };

    const login = async (email, password) => {
        const loggedInUser = loginDemoUser(email, password);
        setUserState(loggedInUser);
        return loggedInUser;
    };

    const loginAsDemo = (role = 'traveler') => {
        const demoUser = loginAsDemoRole(role);
        setUserState(demoUser);
        return demoUser;
    };

    const register = async (formData) => {
        const createdUser = registerDemoUser(formData);
        setUserState(createdUser);
        return createdUser;
    };

    const updateProfile = async (profileUpdates) => {
        if (!user?.uid) return null;
        const updated = updateDemoUserProfile(user.uid, profileUpdates);
        if (updated) setUserState(updated);
        return updated;
    };

    const logout = async () => {
        setCurrentDemoUser(null);
        setUserState(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                loginAsDemo,
                register,
                updateProfile,
                logout,
                setUser,
                isDemoMode: true,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
