
import { Link } from 'react-router-dom'
import {
  GraduationCap,
  ArrowUpRight,
} from 'lucide-react'

function Footer() {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'College Finder', path: '/colleges' },
  ]

  const exploreLinks = [
    { name: 'Aptitude Assessment', path: '/aptitude' },
    { name: 'Skill Gap Analyzer', path: '/skill-gap' },
    { name: 'Student Login', path: '/login' },
  ]

  return (
    <footer className="bg-[#101B3B] text-white">

      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}

          <div className="lg:col-span-1">

            <Link to="/" className="inline-flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3157D5]">
                <GraduationCap size={25} strokeWidth={1.8} />
              </div>

              <h2 className="text-xl font-bold tracking-tight">
                Edu<span className="text-[#19B6C9]">Navigator</span>
              </h2>

            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">
              Your companion in exploring higher education
              opportunities and building a better future.
            </p>

          </div>

          {/* QUICK LINKS */}

          <div>

            <h3 className="text-sm font-bold tracking-wide text-white">
              Quick Links
            </h3>

            <div className="mt-6 flex flex-col gap-4">

              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="w-fit text-sm text-slate-400 transition-colors hover:text-[#19B6C9]"
                >
                  {link.name}
                </Link>
              ))}

            </div>

          </div>

          {/* EXPLORE */}

          <div>

            <h3 className="text-sm font-bold tracking-wide text-white">
              Explore
            </h3>

            <div className="mt-6 flex flex-col gap-4">

              {exploreLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="group flex w-fit items-center gap-1 text-sm text-slate-400 transition-colors hover:text-[#19B6C9]"
                >
                  {link.name}
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition group-hover:opacity-100"
                  />
                </Link>
              ))}

            </div>

          </div>

          {/* OUR MISSION */}

          <div>

            <h3 className="text-sm font-bold tracking-wide text-white">
              Our Mission
            </h3>

            <p className="mt-6 text-sm leading-7 text-slate-400">
              Making higher education exploration easier,
              smarter and more accessible for students
              across Kerala.
            </p>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#19B6C9]">
              Explore Your Future
            </p>

          </div>

        </div>

        {/* BOTTOM SECTION */}

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center md:flex-row md:text-left">

          <p className="text-xs leading-6 text-slate-500 sm:text-sm">
            © {new Date().getFullYear()} EduNavigator Kerala.
            All rights reserved.
          </p>

          <p className="text-xs font-medium text-slate-400 sm:text-sm">
            Explore. Discover. Navigate Your Future.
          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer
