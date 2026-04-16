// src/components/PrivateRoute.jsx
// Wraps pages that require login — redirects to /login if not authenticated

import { Navigate } from 'react-router-dom'
import { useAuth }  from '../context/AuthContext'

export default function PrivateRoute({ children }) {
  const { currentUser } = useAuth()
  return currentUser ? children : <Navigate to="/login" replace />
}
