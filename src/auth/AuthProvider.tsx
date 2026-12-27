import { useContext, createContext, useState, useEffect } from 'react';

interface AuthProviderProps {
  children: React.ReactNode;
}

const AuthContext = createContext({
    isAuthenticated: false,
});

export function AuthProvider({children}: AuthProviderProps) {
    
    return (
        <AuthContext.Provider value={{isAuthenticated: false}}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);

