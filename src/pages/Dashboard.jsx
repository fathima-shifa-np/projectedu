import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  Building2,
  GraduationCap,
  Bookmark,
  Sparkles,
  Target,
} from 'lucide-react'

import { useAuth } from '../context/AuthContext'

function Dashboard() {
  const { user } = useAuth()

  const firstName = user?.name?.split(' ')[0] || 'Student'

  const overview = [
    {
      title: 'Aptitude Assessment',
      description: 'Discover your interests and strengths.',
      status: 'Not Started',
      icon: Brain,
      iconColor: 'text-[#3157D5]',
      iconBg: 'bg-[#3157D5]/10',
      statusColor: 'text-[#3157D5]',
      path: '/aptitude',
      action: 'Start Assessment',
    },
    {
      title: 'Saved Colleges',
      description: 'Keep track of colleges you are interested in.',
      status: '0 Colleges Saved',
      icon: Bookmark,
      iconColor: 'text-[#19B6C9]',
      iconBg: 'bg-[#19B6C9]/10',
      statusColor: 'text-[#1595A5]',
      path: '/colleges',
      action: 'Find Colleges',
    },
    {
      title: 'Skill Gap Analysis',
      description: 'Identify the skills you need to develop.',
      status: 'Not Started',
      icon: Target,
      iconColor: 'text-[#64748B]',
      iconBg: 'bg-slate-100',
      statusColor: 'text-slate-500',
      path: '/skill-gap',
      action: 'Explore Skills',
    },
  ]

  const features = [
    {
      title: 'College Finder',
      description:
        'Explore colleges across Kerala and find institutions that match your academic interests.',
      label: 'Explore Colleges',
      path: '/colleges',
      icon: Building2,
    },
    {
      title: 'Aptitude Assessment',
      description:
        'Understand your interests, abilities and problem-solving preferences through an assessment.',
      label: 'Start Assessment',
      path: '/aptitude',
      icon: Brain,
    },
    {
      title: 'Skill Gap Analyzer',
      description:
        'Discover the skills you need to improve and plan your learning journey.',
      label: 'Explore Skills',
      path: '/skill-gap',
      icon: Sparkles,
    },
  ]

  return (
    <div className="mx-auto max-w-7xl space-y-9">

      {/* Welcome Section */}
      <section className="relative overflow-hidden rounded-2xl bg-[#101B3B] px-6 py-9 text-white md:px-10 md:py-12">

        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -right-8 -top-12 h-48 w-48 rounded-full border border-white/10" />

        <div className="relative z-10 max-w-2xl">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
            <GraduationCap size={15} className="text-[#19B6C9]" />
            <span className="text-xs font-semibold tracking-wide text-slate-200">
              STUDENT DASHBOARD
            </span>
          </div>

          <h1 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
            Welcome back, {firstName}
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 md:text-base">
            Your academic journey continues here. Explore colleges,
            discover your strengths and take meaningful steps towards
            your future.
          </p>

          <Link
            to="/colleges"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#3157D5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2648BD]"
          >
            Explore Colleges
            <ArrowRight size={17} />
          </Link>

        </div>

        <div className="absolute bottom-8 right-12 hidden h-36 w-36 items-center justify-center rounded-full border border-[#19B6C9]/30 bg-white/5 lg:flex">
          <GraduationCap size={66} strokeWidth={1.2} className="text-[#19B6C9]" />
        </div>

      </section>


      {/* Overview Section */}
      <section>

        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#3157D5]">
            Your Progress
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#101B3B]">
            Your Overview
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Keep track of your activities and academic progress.
          </p>
        </div>


        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

          {overview.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#E5E9F2] bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-[#3157D5]/30 hover:shadow-lg hover:shadow-[#101B3B]/5"
              >

                <div className="flex items-start justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.iconBg}`}>
                    <Icon size={22} className={item.iconColor} />
                  </div>

                  <Link
                    to={item.path}
                    aria-label={item.action}
                    className="rounded-lg p-2 text-slate-400 transition hover:bg-[#F5F7FC] hover:text-[#3157D5]"
                  >
                    <ArrowUpRight size={19} />
                  </Link>
                </div>

                <h3 className="mt-5 text-base font-bold text-[#101B3B]">
                  {item.title}
                </h3>

                <p className="mt-2 min-h-10 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#E5E9F2] pt-4">

                  <span className={`text-xs font-semibold ${item.statusColor}`}>
                    {item.status}
                  </span>

                  <Link
                    to={item.path}
                    className="text-xs font-semibold text-[#3157D5] hover:text-[#19B6C9]"
                  >
                    {item.action}
                  </Link>

                </div>

              </div>
            )
          })}

        </div>

      </section>


      {/* Explore Modules */}
      <section>

        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#3157D5]">
            Explore EduNavigator
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#101B3B]">
            Continue Your Journey
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Choose a module and take your next step.
          </p>
        </div>


        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <div
                key={feature.title}
                className="group rounded-xl border border-[#E5E9F2] bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-[#3157D5]/30 hover:shadow-lg hover:shadow-[#101B3B]/5"
              >

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#3157D5]/10 text-[#3157D5]">
                  <Icon size={23} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#101B3B]">
                  {feature.title}
                </h3>

                <p className="mt-3 min-h-16 text-sm leading-6 text-slate-500">
                  {feature.description}
                </p>

                <Link
                  to={feature.path}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#3157D5] transition group-hover:text-[#19B6C9]"
                >
                  {feature.label}
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

              </div>
            )
          })}

        </div>

      </section>


      {/* Bottom Section */}
      <section className="flex flex-col gap-5 rounded-xl border border-[#DCE5FA] bg-[#3157D5]/5 p-6 md:flex-row md:items-center md:justify-between md:p-8">

        <div className="flex items-start gap-4">

          <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#3157D5] sm:flex">
            <BookOpen size={23} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#101B3B]">
              Your future starts with the right direction.
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
              Explore your options, understand your strengths
              and make informed academic decisions.
            </p>
          </div>

        </div>

        <Link
          to="/aptitude"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#101B3B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#3157D5]"
        >
          Discover Yourself
          <ArrowRight size={17} />
        </Link>

      </section>

    </div>
  )
}

export default Dashboard