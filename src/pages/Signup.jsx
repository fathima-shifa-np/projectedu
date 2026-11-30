
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  GraduationCap,
  User,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'

function Signup() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [showPassword, setShowPassword] = useState(false)
  const [passwordError, setPasswordError] = useState('')
  const [formError, setFormError] = useState('')

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [agreed, setAgreed] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    setPasswordError('')
    setFormError('')
  }

  const getPasswordStrength = () => {
    const password = formData.password

    if (!password) return null
    if (password.length < 6) return 'Weak'
    if (password.length < 8) return 'Medium'

    return 'Strong'
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.fullName.trim() || !formData.email.trim()) {
      setFormError('Please fill in all required fields.')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setPasswordError('Passwords do not match.')
      return
    }

    if (formData.password.length < 6) {
      setPasswordError('Password must contain at least 6 characters.')
      return
    }

    if (!agreed) {
      setFormError('Please accept the Terms and Conditions.')
      return
    }

    login({
      name: formData.fullName.trim(),
      email: formData.email.trim(),
    })

    navigate('/dashboard')
  }

  const inputStyle =
    'w-full rounded-lg border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#3157D5] focus:ring-4 focus:ring-blue-50'

  const benefits = [
    'Explore colleges across Kerala',
    'Discover courses that suit you',
    'Understand your interests and strengths',
    'Plan your future learning journey',
  ]

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F7FC] px-5 py-10 sm:px-8">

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

            <div className="mt-16">

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#19B6C9]">
                Start Your Journey
              </p>

              <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight">
                Your Future Starts With the Right Choice.
              </h2>

              <p className="mt-6 text-sm leading-8 text-slate-300">
                Create your EduNavigator account and discover
                educational opportunities that match your
                interests and ambitions.
              </p>

            </div>

            {/* BENEFITS */}

            <div className="mt-9 space-y-5">

              {benefits.map((item) => (
                <div key={item} className="flex items-center gap-3">

                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-[#19B6C9]"
                  />

                  <p className="text-sm text-slate-200">
                    {item}
                  </p>

                </div>
              ))}

            </div>

          </div>

          <div className="relative border-t border-white/10 pt-6">

            <p className="text-xs font-semibold tracking-[0.16em] text-[#19B6C9]">
              EDUNAVIGATOR KERALA
            </p>

            <p className="mt-2 text-xs text-slate-400">
              Explore Your Future.
            </p>

          </div>

        </section>

        {/* RIGHT PANEL */}

        <section className="flex flex-col justify-center px-7 py-10 sm:px-12 lg:px-14">

          {/* MOBILE BRAND */}

          <Link to="/" className="mb-9 inline-flex items-center gap-3 md:hidden">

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
              Get Started
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101B3B]">
              Create Account
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Join EduNavigator and explore your possibilities.
            </p>

          </div>

          {/* SIGNUP FORM */}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            {/* FULL NAME */}

            <div>

              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Full Name
              </label>

              <div className="relative">

                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  className={inputStyle}
                />

              </div>

            </div>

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
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  className={inputStyle}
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
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  minLength={6}
                  required
                  autoComplete="new-password"
                  className={`${inputStyle} pr-12`}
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

              {formData.password && (
                <p className="mt-2 text-xs text-slate-500">
                  Password strength:{' '}
                  <span
                    className={`font-semibold ${
                      getPasswordStrength() === 'Weak'
                        ? 'text-red-500'
                        : getPasswordStrength() === 'Medium'
                          ? 'text-amber-600'
                          : 'text-green-600'
                    }`}
                  >
                    {getPasswordStrength()}
                  </span>
                </p>
              )}

            </div>

            {/* CONFIRM PASSWORD */}

            <div>

              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Confirm Password
              </label>

              <div className="relative">

                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  autoComplete="new-password"
                  className={`${inputStyle} ${
                    passwordError
                      ? 'border-red-300 focus:border-red-400 focus:ring-red-50'
                      : ''
                  }`}
                />

              </div>

              {passwordError && (
                <p role="alert" className="mt-2 text-xs text-red-600">
                  {passwordError}
                </p>
              )}

            </div>

            {/* TERMS */}

            <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-500">

              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => {
                  setAgreed(e.target.checked)
                  setFormError('')
                }}
                className="mt-1 h-4 w-4 shrink-0 accent-[#3157D5]"
              />

              <span className="leading-6">
                I agree to the Terms & Conditions and Privacy Policy.
              </span>

            </label>

            {/* FORM ERROR */}

            {formError && (
              <p
                role="alert"
                className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600"
              >
                {formError}
              </p>
            )}

            {/* SUBMIT */}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#3157D5] py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-900/10 transition hover:bg-[#2648B8] focus:outline-none focus:ring-4 focus:ring-blue-100"
            >
              Create Account
              <ArrowRight size={18} />
            </button>

          </form>

          {/* LOGIN LINK */}

          <div className="mt-7 border-t border-slate-100 pt-6 text-center">

            <p className="text-sm text-slate-500">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-semibold text-[#3157D5] transition hover:text-[#101B3B]"
              >
                Login
              </Link>
            </p>

          </div>

          {/* BACK TO HOME */}

          <Link
            to="/"
            className="mt-5 text-center text-xs font-medium text-slate-400 transition hover:text-[#3157D5]"
          >
            Back to Home
          </Link>

        </section>

      </div>

    </main>
  )
}

export default Signup
