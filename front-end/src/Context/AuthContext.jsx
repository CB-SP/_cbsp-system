import { createContext, useState } from "react";
import { login as loginService } from '../services/authService'



export const AuthContext = createContext(null)

export default function AuthProvider({ children }) {
    const [token, setToken] = useState(() =>
        localStorage.getItem("token")
    )

    const [isLoading, setIsLoading] = useState(false)

    async function login(credentials) {
        try {
            setIsLoading(true)

            const response = await loginService(credentials)

            if (!response.success) {
                throw new Error(response.message || "Não foi possível comunicar com a api")
            }

            setToken(response.token)
            localStorage.setItem("token", response.token)

            
            return response

        } finally {
            setIsLoading(false)
        }
    }

    function logout() {
        setToken(null)
        localStorage.removeItem("token")
    }

    const isAuthenticated = !!token

    return (
        <AuthContext.Provider
            value={{
                token,
                login,
                logout,
                isLoading,
                isAuthenticated
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}