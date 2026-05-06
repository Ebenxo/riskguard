import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth }    from './context/AuthContext'
import { Landing }    from './pages/Landing'
import { Login }      from './pages/Login'
import { Register }   from './pages/Register'
import { Dashboard }  from './pages/Dashboard'

function ProtectedRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/"          element={<Landing />}  />
      <Route path="/login"     element={<Login />}    />
      <Route path="/register"  element={<Register />} />
      <Route path="/dashboard" element={
        <ProtectedRoute><Dashboard /></ProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
