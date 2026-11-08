import { useAuth } from "../../hooks/useAuth"
import { useNavigate } from "react-router-dom"
import {toast} from 'react-toastify'

export default function Dashboard() {
    const { logout } = useAuth()
    const navigate = useNavigate()

    function handleLogout() {
        logout()
        navigate('/Login')
        toast.info("Você saíu da página!")
    }

    return (
        <>
            <h1>Bem Vindo ao Dashboard</h1>
            <button onClick={handleLogout}>Logout</button>
        </>
    )
}