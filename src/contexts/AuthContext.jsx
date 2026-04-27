import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const admin = localStorage.getItem('isAdmin') === 'true';
        const userEmail = localStorage.getItem('userEmail');
        const userName = localStorage.getItem('userName');

        if (loggedIn) {
            setIsLoggedIn(true);
            setIsAdmin(admin);
            setUser({
                email: userEmail || '',
                name: userName || userEmail?.split('@')[0] || 'User'
            });
        }
    }, []);

    const login = (email, password, remember = false) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const isAdminUser = email === 'admin@fibre.com' && password === 'admin123';
                
                if (email && password) {
                    const userName = email.split('@')[0].replace(/\./g, ' ').replace(/^./, c => c.toUpperCase());
                    
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('userEmail', email);
                    localStorage.setItem('userName', userName);
                    localStorage.setItem('isAdmin', isAdminUser.toString());
                    
                    if (remember) {
                        localStorage.setItem('rememberMe', 'true');
                    }
                    
                    setIsLoggedIn(true);
                    setIsAdmin(isAdminUser);
                    setUser({ email, name: userName });
                    
                    resolve({ success: true, isAdmin: isAdminUser });
                } else {
                    reject(new Error('Invalid credentials'));
                }
            }, 1000);
        });
    };

    const signup = (name, email, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (name && email && password) {
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('userEmail', email);
                    localStorage.setItem('userName', name);
                    localStorage.setItem('isAdmin', 'false');
                    
                    setIsLoggedIn(true);
                    setIsAdmin(false);
                    setUser({ email, name });
                    
                    resolve({ success: true });
                } else {
                    reject(new Error('Invalid information'));
                }
            }, 1000);
        });
    };

    const logout = () => {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        localStorage.removeItem('rememberMe');
        localStorage.removeItem('isAdmin');
        
        setIsLoggedIn(false);
        setIsAdmin(false);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{
            isLoggedIn,
            isAdmin,
            user,
            login,
            signup,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    );
};