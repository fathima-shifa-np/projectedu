import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'

import Navbar from './components/Navbar'
import MainLayout from './layouts/MainLayout'

import Home from './pages/Home'
import About from './pages/About'
import CollegeFinder from './pages/CollegeFinder'
import CollegeDetails from './pages/CollegeDetails'
import CompareColleges from './pages/CompareColleges'
import Aptitude from './pages/Aptitude'
import AptitudeTest from './pages/AptitudeTest'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import SkillGap from './pages/SkillGap'

function App() {
  const { user } = useAuth()

  return (
    <Routes>

      {/* Home Page */}
      <Route
        path="/"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <>
              <Navbar />
              <Home />
            </>
          )
        }
      />

      {/* About Page */}
      <Route
        path="/about"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <>
              <Navbar />
              <About />
            </>
          )
        }
      />

      {/* Login Page */}
      <Route
        path="/login"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Login />
          )
        }
      />

      {/* Signup Page */}
      <Route
        path="/signup"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Signup />
          )
        }
      />

      {/* Protected Portal Pages */}
      <Route
        element={
          user ? (
            <MainLayout />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      >

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* College Finder */}
        <Route
          path="/colleges"
          element={<CollegeFinder />}
        />

        {/* College Details */}
        <Route
          path="/colleges/:id"
          element={<CollegeDetails />}
        />

        {/* Compare Colleges */}
        <Route
          path="/compare-colleges"
          element={<CompareColleges />}
        />

        {/* Aptitude */}
        <Route
          path="/aptitude"
          element={<Aptitude />}
        />

        {/* Aptitude Test */}
        <Route
          path="/aptitude-test"
          element={<AptitudeTest />}
        />

        {/* Skill Gap Analyzer */}
        <Route
          path="/skill-gap"
          element={<SkillGap />}
        />

      </Route>

    </Routes>
  )
}

export default App