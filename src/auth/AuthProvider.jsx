import { useState, useEffect, useContext, createContext} from 'react'
import { Navigate } from 'react-router-dom'
import { jwtDecode } from 'jwt-decode'

const API_URL = 'https://backend-terminal-pasajeros.onrender.com/' 


const AuthContext = createContext({
    isAuthenticated: false,
    userType: null,
    userData: null,
    accessToken: null,
    login: () => {},
    logout: () => {}
});

export const AuthProvider = ({children}) => {
    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        return localStorage.getItem('accessToken') !== null;
    });

    const [refreshToken, setRefreshToken] = useState(() => {
        return localStorage.getItem('refreshToken');
    });

    const [userType, setUserType] = useState(null);
    const [userData, setUserData] = useState(null);
    const [accessToken, setAccessToken] = useState(() => {
        return localStorage.getItem('accessToken');
    });

    const login = (userData, tokens) => {
        localStorage.setItem('accessToken', tokens.accessToken);
        localStorage.setItem('refreshToken', tokens.refreshToken);
        localStorage.setItem('userData', JSON.stringify(userData));
        setAccessToken(tokens.accessToken);
        setRefreshToken(tokens.refreshToken);
        setIsAuthenticated(true);
        setUserType(userData.tipo_id);
        setUserData(userData);
    };

    const logout = () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('userData');
        setAccessToken(null);
        setRefreshToken(null);
        setIsAuthenticated(false);
        setUserType(null);
        setUserData(null);
    };

    const refreshAuthToken = async () => {
        try {
            const refreshToken = localStorage.getItem('refreshToken');
            if (!refreshToken) {
                logout();
                return false;
            }
    
            const response = await fetch(`${API_URL}api/refresh-token`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ refreshToken })
            });
    
            const data = await response.json();
    
            if (response.ok) {
                localStorage.setItem('accessToken', data.body.accessToken);
                setAccessToken(data.body.accessToken);
                return true;
            } else if (data.body?.expired) {
                
                logout();
                window.location.href = '/login?sessionExpired=true';
                return false;
            } else {
                logout();
                return false;
            }
        } catch (error) {
            console.error("Error refreshing token:", error);
            logout();
            return false;
        }
    };

    useEffect(() => {
        const verifyToken = async () => {
            const token = localStorage.getItem('accessToken');
            if (token) {
                try {
                    const decoded = jwtDecode(token);
                    if (decoded.exp * 1000 < Date.now()) {
                        await refreshAuthToken();
                    }
                } catch (error) {
                    console.error("Token verification error:", error);
                }
            }
        };

        const interval = setInterval(verifyToken, 5 * 60 * 1000);
        return () => clearInterval(interval);
    }, []);



    useEffect(() => {
        const token = localStorage.getItem('accessToken');
        const userData = localStorage.getItem('userData');
        
        if (token && userData) {
            try {
                const parsedUserData = JSON.parse(userData);
                setAccessToken(token);
                setIsAuthenticated(true);
                setUserType(parsedUserData.tipo_id);
                setUserData(parsedUserData);
            } catch (error) {
                console.error("Error parsing user data:", error);
                logout();
            }
        }
    }, []);

    return (
        <AuthContext.Provider value={{ 
            isAuthenticated, 
            userType,
            userData,
            accessToken,
            login, 
            logout,
            refreshAuthToken
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);