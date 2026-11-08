import Login from "./pages/Login"
import Dashboard from './pages/Dashboard'
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute"
import './styles/tokens.css'
import './App.css'
import { Routes, Route } from "react-router-dom"
import { useNotification } from './hooks/useNotification'
import { ToastContainer } from 'react-toastify'
import "react-toastify/dist/ReactToastify.css"


function App() {
  const { notification } = useNotification()
  console.log(notification)

  return (
    <>
      <ToastContainer />

      <Routes>
        <Route path="/" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/Dashboard" element={<Dashboard />} />
        </Route>
      </Routes>

    </>
  )
}

export default App
