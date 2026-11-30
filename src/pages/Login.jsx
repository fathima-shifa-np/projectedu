
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  GraduationCap,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.email || !formData.password) {
      setError('Please enter your email and password.')
      return
    }

    // Frontend demo login.
    // Real authentication will be connected through the backend.
    const name = formData.email.split('@')[0]

    login({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      email: formData.email,
    })

    navigate('/dashboard')
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F7FC] px-5 py-12 sm:px-8">

      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 md:grid-cols-2">

        {/* LEFT PANEL */}

        <section className="relative hidden flex-col justify-between overflow-hidden bg-[#101B3B] p-10 text-white md:flex lg:p-12">

          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />

          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative">

            <Link to="/" className="inline-flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3157D5]">
                <GraduationCap size={25} />
              </div>

              <div>
                <h1 className="text-xl font-bold tracking-tight">
                  EduNavigator
                </h1>

                <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Explore Your Future
                </p>
              </div>

            </Link>

            <div className="mt-24">

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#19B6C9]">
                Welcome Back
              </p>

              <h2 className="mt-5 max-w-sm text-4xl font-bold leading-tight tracking-tight lg:text-[42px]">
                Your Future Starts With the Right Direction.
              </h2>

              <p className="mt-6 max-w-sm text-sm leading-8 text-slate-300">
                Explore colleges, discover your interests and take
                the next step towards your educational goals with
                EduNavigator.
              </p>

            </div>

          </div>

          <div className="relative border-t border-white/10 pt-6">

            <div className="flex items-center gap-3">
              <ShieldCheck size={19} className="text-[#19B6C9]" />

              <p className="text-xs text-slate-400">
                Your educational journey, all in one place.
              </p>
            </div>

          </div>

        </section>

        {/* RIGHT PANEL */}

        <section className="flex flex-col justify-center px-7 py-12 sm:px-12 lg:px-14">

          {/* MOBILE BRAND */}

          <Link to="/" className="mb-10 inline-flex items-center gap-3 md:hidden">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#101B3B] text-white">
              <GraduationCap size={24} />
            </div>

            <div>
              <h1 className="text-lg font-bold text-[#101B3B]">
                Edu<span className="text-[#3157D5]">Navigator</span>
              </h1>

              <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Explore Your Future
              </p>
            </div>

          </Link>

          {/* HEADING */}

          <div>

            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#3157D5]">
              Student Portal
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101B3B]">
              Welcome Back!
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Sign in to continue your journey with EduNavigator.
            </p>

          </div>

          {/* LOGIN FORM */}

          <form onSubmit={handleSubmit} className="mt-9 space-y-6">

            {/* EMAIL */}

            <div>

              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Email Address
              </label>

              <div className="relative">

                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  autoComplete="email"
                  className="w-full rounded-lg border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#3157D5] focus:ring-4 focus:ring-blue-50"
                />

              </div>

            </div>

            {/* PASSWORD */}

            <div>

              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Password
              </label>

              <div className="relative">

                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full rounded-lg border border-slate-200 bg-white py-3.5 pl-11 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#3157D5] focus:ring-4 focus:ring-blue-50"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-[#3157D5]"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>

            </div>

            {/* ERROR */}

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600"
              >
                {error}
              </p>
            )}

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#3157D5] py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-900/10 transition hover:bg-[#2648B8] focus:outline-none focus:ring-4 focus:ring-blue-100"
            >
              Sign In
              <ArrowRight size={18} />
            </button>

          </form>

          {/* SIGNUP LINK */}

          <div className="mt-8 border-t border-slate-100 pt-7 text-center">

            <p className="text-sm text-slate-500">
              Don't have an account?{' '}
              <Link
                to="/signup"
                className="font-semibold text-[#3157D5] transition hover:text-[#101B3B]"
              >
                Create Account
              </Link>
            </p>

          </div>

          {/* BACK TO HOME */}

          <Link
            to="/"
            className="mt-6 text-center text-xs font-medium text-slate-400 transition hover:text-[#3157D5]"
          >
            Back to Home
          </Link>

        </section>

      </div>

    </main>
  )
}

export default Login
