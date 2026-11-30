import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  GraduationCap,
  LayoutDashboard,
  Search,
  Brain,
  Sparkles,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react'

import { useAuth } from '../context/AuthContext'

function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false)

  const { user, logout } = useAuth()
  const location = useLocation()

  const navItems = [
    {
      name: 'Overview',
      path: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      name: 'College Finder',
      path: '/colleges',
      icon: Search,
    },
    {
      name: 'Aptitude Assessment',
      path: '/aptitude',
      icon: Brain,
    },
    {
      name: 'Skill Gap Analyzer',
      path: '/skill-gap',
      icon: Sparkles,
    },
  ]

  const currentPage =
    navItems.find((item) =>
      location.pathname.startsWith(item.path)
    )?.name || 'EduNavigator'

  const initial = user?.name?.charAt(0)?.toUpperCase() || 'S'

  const handleLogout = () => {
    logout()
    window.location.replace('/')
  }

  return (
    <div className="min-h-screen bg-[#F5F7FC]">

      {/* Mobile Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#101B3B]/40 lg:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-[#E5E9F2] bg-white transition-transform duration-300 lg:translate-x-0 ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >

        {/* Logo */}
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-[#E5E9F2] px-6">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#101B3B]">
              <GraduationCap size={23} className="text-white" />
            </div>

            <div>
              <h1 className="text-[17px] font-bold tracking-tight text-[#101B3B]">
                EduNavigator
              </h1>

              <p className="mt-0.5 text-[9px] font-semibold tracking-[1.5px] text-[#64748B]">
                EXPLORE YOUR FUTURE
              </p>
            </div>

          </div>

          <button
            onClick={() => setMenuOpen(false)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>

        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-8">

          <p className="mb-4 px-3 text-[11px] font-bold uppercase tracking-[1.5px] text-slate-400">
            Main Menu
          </p>

          <nav className="space-y-1.5">

            {navItems.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/dashboard'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `group flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-[#3157D5]/10 text-[#3157D5]'
                        : 'text-[#64748B] hover:bg-[#F5F7FC] hover:text-[#101B3B]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-3">

                        <Icon
                          size={19}
                          strokeWidth={isActive ? 2.3 : 1.8}
                        />

                        <span>{item.name}</span>

                      </div>

                      {isActive && (
                        <ChevronRight size={16} />
                      )}
                    </>
                  )}
                </NavLink>
              )
            })}

          </nav>

        </div>

        {/* Bottom Profile */}
        <div className="shrink-0 border-t border-[#E5E9F2] p-4">

          <div className="mb-3 flex items-center gap-3 rounded-xl bg-[#F5F7FC] p-3">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3157D5] text-sm font-bold text-white">
              {initial}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[#101B3B]">
                {user?.name || 'Student'}
              </p>

              <p className="truncate text-xs text-slate-500">
                {user?.email || 'Student Account'}
              </p>
            </div>

          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600"
          >
            <LogOut size={18} />
            Log Out
          </button>

        </div>

      </aside>

      {/* Main Area */}
      <div className="min-h-screen lg:ml-64">

        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#E5E9F2] bg-white px-5 md:px-8">

          {/* Left Section */}
          <div className="flex items-center gap-4">

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-lg p-2 text-[#101B3B] transition hover:bg-[#F5F7FC] lg:hidden"
              aria-label="Toggle menu"
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="text-lg font-bold text-[#101B3B] md:text-xl">
                {currentPage}
              </h2>

              <p className="mt-0.5 hidden text-xs text-slate-500 sm:block">
                Explore your academic journey
              </p>
            </div>

          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">

            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold text-[#101B3B]">
                {user?.name || 'Student'}
              </p>

              <p className="mt-0.5 text-xs text-slate-500">
                Welcome back!
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3157D5] text-sm font-bold text-white">
              {initial}
            </div>

          </div>

        </header>

        {/* Page Content */}
        <main className="min-h-[calc(100vh-80px)] px-4 py-6 md:px-8 md:py-8">

          <Outlet />

        </main>

      </div>

    </div>
  )
}

export default MainLayout