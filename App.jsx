import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import PrivateRoute from './components/PrivateRoute'
import Navbar from './components/Navbar'
import './styles/style.css'

import Home        from './pages/Home'
import Login       from './pages/Login'
import Register    from './pages/Register'
import Mood        from './pages/Mood'
import Journal     from './pages/Journal'
import Quote       from './pages/Quote'
import Suggestions from './pages/Suggestions'
import Weekly      from './pages/Weekly'
import HabitTracker from './pages/HabitTracker'
import Support     from './pages/Support'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Public */}
          <Route path="/"          element={<Home />} />
          <Route path="/login"     element={<Login />} />
          <Route path="/register"  element={<Register />} />
          <Route path="/support"   element={<Support />} />

          {/* Private — must be logged in */}
          <Route path="/mood"        element={<PrivateRoute><Mood /></PrivateRoute>} />
          <Route path="/journal"     element={<PrivateRoute><Journal /></PrivateRoute>} />
          <Route path="/quote"       element={<PrivateRoute><Quote /></PrivateRoute>} />
          <Route path="/suggestions" element={<PrivateRoute><Suggestions /></PrivateRoute>} />
          <Route path="/weekly"      element={<PrivateRoute><Weekly /></PrivateRoute>} />
          <Route path="/habits" element={<PrivateRoute><HabitTracker /></PrivateRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
