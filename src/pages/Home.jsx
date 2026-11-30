import { Link } from 'react-router-dom'
import {
  GraduationCap,
  Brain,
  Target,
  ArrowRight,
  Search,
  BookOpen,
  ChartNoAxesCombined,
  CheckCircle2,
  ChevronRight,
  Compass,
  Lightbulb,
  ShieldCheck,
  MoveRight,
} from 'lucide-react'

import { colleges } from '../data/colleges.js'

function Home() {
  const universityCount = new Set(
    colleges.map((college) => college.university)
  ).size

  const features = [
    {
      icon: GraduationCap,
      number: '01',
      title: 'College Finder',
      description:
        'Explore colleges across Kerala, discover available courses and find institutions that align with your academic goals.',
      link: 'Explore colleges',
      color: 'bg-blue-50 text-blue-700',
    },
    {
      icon: Brain,
      number: '02',
      title: 'Aptitude Assessment',
      description:
        'Understand your interests, strengths and thinking preferences through a structured assessment.',
      link: 'Discover your strengths',
      color: 'bg-indigo-50 text-indigo-700',
    },
    {
      icon: Target,
      number: '03',
      title: 'Skill Gap Analyzer',
      description:
        'Identify the skills required for your career goals and build a personalised learning direction.',
      link: 'Explore skill development',
      color: 'bg-cyan-50 text-cyan-700',
    },
  ]

  const steps = [
    {
      number: '01',
      icon: Search,
      title: 'Explore Opportunities',
      description:
        'Discover colleges, courses and higher education opportunities.',
    },
    {
      number: '02',
      icon: Lightbulb,
      title: 'Understand Yourself',
      description:
        'Explore your interests, strengths and areas for development.',
    },
    {
      number: '03',
      icon: Compass,
      title: 'Plan Your Future',
      description:
        'Use educational guidance to make informed academic decisions.',
    },
  ]

  const stats = [
    { value: '14', label: 'Kerala Districts' },
    { value: colleges.length, label: 'Demo College Listings' },
    { value: universityCount, label: 'Universities Represented' },
    { value: '03', label: 'Guidance Modules' },
  ]

  return (
    <main className="overflow-hidden bg-white text-slate-800">

      {/* HERO */}

      <section className="relative bg-[#101B3B] text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-[#152957] via-[#101B3B] to-[#101B3B]" />

        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-28">

          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-white/5 px-4 py-2 text-sm font-medium text-blue-200">
              <GraduationCap size={17} />
              Your Education Journey Starts Here
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-[60px]">
              Find Your Path.
              <span className="mt-2 block text-[#19B6C9]">
                Shape Your Future.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Choosing the right higher education path can be challenging.
              EduNavigator brings college discovery, aptitude guidance and
              skill development together in one platform.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/signup"
                className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#3157D5] px-7 py-4 font-semibold text-white shadow-lg shadow-blue-950/20 transition hover:bg-blue-500"
              >
                Get Started
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-3 rounded-lg border border-slate-500/60 px-7 py-4 font-semibold text-white transition hover:border-white hover:bg-white/5"
              >
                Student Login
                <MoveRight size={18} />
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
              {[
                'College Discovery',
                'Aptitude Guidance',
                'Skill Development',
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#19B6C9]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* OVERVIEW PANEL */}

          <div className="relative mx-auto w-full max-w-lg">
            <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-sm sm:p-7">

              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-lg font-semibold text-white">
                    Your Education Overview
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Explore your possibilities
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300">
                  <GraduationCap size={25} />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/5 bg-white/5 p-5">
                  <GraduationCap size={22} className="text-[#19B6C9]" />
                  <p className="mt-4 text-3xl font-bold text-white">
                    {colleges.length}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Demo College Listings
                  </p>
                </div>

                <div className="rounded-xl border border-white/5 bg-white/5 p-5">
                  <BookOpen size={22} className="text-blue-300" />
                  <p className="mt-4 text-3xl font-bold text-white">
                    {universityCount}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Universities Represented
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-white p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#3157D5]">
                    <ChartNoAxesCombined size={23} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      Discover Your Potential
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Three areas of educational guidance
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2">
                  {[
                    { icon: GraduationCap, label: 'Colleges' },
                    { icon: Brain, label: 'Aptitude' },
                    { icon: Target, label: 'Skills' },
                  ].map((item) => {
                    const Icon = item.icon

                    return (
                      <div
                        key={item.label}
                        className="flex flex-col items-center gap-2 rounded-lg bg-slate-50 px-2 py-4"
                      >
                        <Icon size={21} className="text-[#3157D5]" />
                        <span className="text-xs font-semibold text-slate-600">
                          {item.label}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <p className="mt-5 text-center text-xs text-slate-400">
                One platform. More possibilities. A brighter future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}

      <section className="border-b border-slate-100 bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 sm:px-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white px-4 py-7 text-center transition hover:border-blue-200 hover:shadow-md"
            >
              <p className="text-3xl font-bold tracking-tight text-[#3157D5] sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-xs font-medium text-slate-500 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}

      <section className="bg-[#F5F7FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#3157D5]">
              What We Offer
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#101B3B] sm:text-4xl">
              Everything You Need to
              <span className="text-[#3157D5]"> Move Forward</span>
            </h2>

            <p className="mt-5 leading-7 text-slate-500">
              Explore educational opportunities, understand your potential
              and prepare for the possibilities ahead.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className="group rounded-xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5 sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${feature.color}`}>
                      <Icon size={24} />
                    </div>

                    <span className="text-sm font-semibold text-slate-300">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-[#101B3B]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 min-h-20 text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#3157D5]">
                    {feature.link}
                    <ArrowRight
                      size={17}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#3157D5]">
              Simple Process
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#101B3B] sm:text-4xl">
              Your Journey Starts Here
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              A structured approach to help you understand your options
              and make informed educational decisions.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon

              return (
                <div
                  key={step.number}
                  className="rounded-xl border border-slate-100 bg-white p-7 text-center transition hover:border-blue-100 hover:shadow-lg"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-[#3157D5]">
                    <Icon size={25} />
                  </div>

                  <p className="mt-5 text-xs font-bold tracking-widest text-[#19B6C9]">
                    STEP {step.number}
                  </p>

                  <h3 className="mt-3 text-lg font-bold text-[#101B3B]">
                    {step.title}
                  </h3>

                  <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-slate-500">
                    {step.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}

      <section className="px-5 pb-20 sm:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#101B3B] px-6 py-16 text-center sm:px-12 sm:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#19B6C9]">
            Your Future Begins Today
          </p>

          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold text-white sm:text-4xl">
            Ready to Explore Your Future?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            Take the first step towards making informed decisions
            about your higher education journey.
          </p>

          <Link
            to="/signup"
            className="mt-8 inline-flex items-center justify-center gap-3 rounded-lg bg-[#3157D5] px-8 py-4 font-semibold text-white transition hover:bg-blue-500"
          >
            Create Your Account
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="bg-[#101B3B] text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

            <div className="lg:col-span-2">
              <Link to="/" className="inline-flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#3157D5]">
                  <GraduationCap size={23} />
                </div>

                <span className="text-xl font-bold tracking-tight">
                  Edu<span className="text-[#19B6C9]">Navigator</span>
                </span>
              </Link>

              <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
                Helping students explore higher education opportunities,
                understand their strengths and make informed decisions
                about their future.
              </p>

              <p className="mt-5 text-xs font-semibold tracking-[0.15em] text-slate-500">
                EXPLORE YOUR FUTURE
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">Explore</h3>

              <div className="mt-5 flex flex-col gap-4 text-sm text-slate-400">
                <Link to="/" className="transition hover:text-[#19B6C9]">
                  Home
                </Link>
                <Link to="/about" className="transition hover:text-[#19B6C9]">
                  About Us
                </Link>
                <Link to="/login" className="transition hover:text-[#19B6C9]">
                  Student Login
                </Link>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-white">Get Started</h3>

              <div className="mt-5 flex flex-col gap-4 text-sm text-slate-400">
                <Link to="/signup" className="transition hover:text-[#19B6C9]">
                  Create Account
                </Link>
                <Link to="/login" className="transition hover:text-[#19B6C9]">
                  Login
                </Link>
              </div>
            </div>

          </div>

          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-500 sm:flex-row">
            <p>
              © {new Date().getFullYear()} EduNavigator. All rights reserved.
            </p>

            <p>Explore Your Future.</p>
          </div>
        </div>
      </footer>

    </main>
  )
}

export default Home