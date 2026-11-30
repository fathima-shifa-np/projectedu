import { Link, useParams } from 'react-router-dom'
import {
  GraduationCap,
  MapPin,
  Landmark,
  Building2,
  BookOpen,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'

import { colleges } from '../data/colleges.js'

function CollegeDetails() {
  const { id } = useParams()

  const college = colleges.find(
    (item) => item.id === Number(id)
  )

  if (!college) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-xl border border-[#E5E9F2] bg-white px-6 text-center">

        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#3157D5]/10 text-[#3157D5]">
          <GraduationCap size={32} />
        </div>

        <h1 className="mt-5 text-2xl font-bold text-[#101B3B]">
          College Not Found
        </h1>

        <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
          Sorry, we couldn't find the college you're looking for.
          It may have been removed or the link may be incorrect.
        </p>

        <Link
          to="/colleges"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#3157D5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2648BD]"
        >
          <ArrowLeft size={17} />
          Back to College Finder
        </Link>

      </div>
    )
  }

  const information = [
    {
      label: 'College Name',
      value: college.name,
      icon: Building2,
    },
    {
      label: 'District',
      value: `${college.district}, Kerala`,
      icon: MapPin,
    },
    {
      label: 'Affiliated University',
      value: college.university,
      icon: Landmark,
    },
    {
      label: 'Institution Type',
      value: college.type,
      icon: GraduationCap,
    },
  ]

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* College Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-[#101B3B] px-6 py-8 text-white md:px-9 md:py-10">

        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -right-4 -top-12 h-48 w-48 rounded-full border border-white/10" />

        <div className="relative z-10">

          {/* Back Navigation */}
          <Link
            to="/colleges"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-[#19B6C9]"
          >
            <ArrowLeft size={16} />
            Back to College Finder
          </Link>


          {/* College Heading */}
          <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center">

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#19B6C9]">
              <GraduationCap size={34} />
            </div>

            <div>

              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-slate-200">
                <Building2 size={13} />
                {college.type} College
              </span>

              <h1 className="mt-3 text-2xl font-bold leading-tight md:text-3xl">
                {college.name}
              </h1>

              <p className="mt-3 flex items-center gap-2 text-sm text-slate-300">
                <MapPin size={16} className="text-[#19B6C9]" />
                {college.district}, Kerala
              </p>

            </div>

          </div>


          {/* College Summary */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">

            <div className="rounded-xl border border-white/10 bg-white/10 p-4">
              <div className="flex items-center gap-2 text-slate-300">
                <MapPin size={15} className="text-[#19B6C9]" />
                <p className="text-xs">District</p>
              </div>

              <p className="mt-2 font-semibold">
                {college.district}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/10 p-4">
              <div className="flex items-center gap-2 text-slate-300">
                <Building2 size={15} className="text-[#19B6C9]" />
                <p className="text-xs">College Type</p>
              </div>

              <p className="mt-2 font-semibold">
                {college.type}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/10 p-4">
              <div className="flex items-center gap-2 text-slate-300">
                <BookOpen size={15} className="text-[#19B6C9]" />
                <p className="text-xs">Available Courses</p>
              </div>

              <p className="mt-2 font-semibold">
                {college.courses.length} Courses
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* College Information */}
      <section>

        <div className="mb-6">

          <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#3157D5]">
            Institution Overview
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#101B3B]">
            College Information
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Basic information about this educational institution.
          </p>

        </div>


        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

          {information.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.label}
                className="rounded-xl border border-[#E5E9F2] bg-white p-5 transition hover:border-[#3157D5]/30 hover:shadow-md"
              >

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3157D5]/10 text-[#3157D5]">
                  <Icon size={21} />
                </div>

                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  {item.label}
                </p>

                <h3 className="mt-2 text-sm font-bold leading-6 text-[#101B3B]">
                  {item.value}
                </h3>

              </div>
            )
          })}

        </div>

      </section>


      {/* Available Courses */}
      <section className="rounded-xl border border-[#E5E9F2] bg-white p-5 md:p-7">

        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>

            <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#3157D5]">
              Academic Programs
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#101B3B]">
              Available Courses
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Explore the courses listed for this college.
            </p>

          </div>

          <div className="flex w-fit items-center gap-2 rounded-lg border border-[#3157D5]/15 bg-[#3157D5]/5 px-4 py-2.5 text-sm font-semibold text-[#3157D5]">
            <BookOpen size={16} />
            {college.courses.length} Courses
          </div>

        </div>


        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {college.courses.map((course, index) => (

            <div
              key={course}
              className="group rounded-xl border border-[#E5E9F2] p-4 transition hover:border-[#3157D5]/30 hover:bg-[#F5F7FC]"
            >

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#3157D5]/10 text-[#3157D5] transition group-hover:bg-[#3157D5] group-hover:text-white">
                  <GraduationCap size={21} />
                </div>

                <div className="min-w-0 flex-1">

                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Course {index + 1}
                  </p>

                  <h3 className="mt-1 text-sm font-semibold leading-5 text-[#101B3B]">
                    {course}
                  </h3>

                </div>

                <CheckCircle2
                  size={17}
                  className="shrink-0 text-[#19B6C9]"
                />

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* Bottom Navigation */}
      <section className="flex flex-col items-start justify-between gap-5 rounded-xl border border-[#DCE5FA] bg-[#3157D5]/5 p-6 sm:flex-row sm:items-center md:p-8">

        <div>

          <h3 className="text-lg font-bold text-[#101B3B]">
            Explore More Colleges
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Discover other institutions and educational opportunities across Kerala.
          </p>

        </div>

        <Link
          to="/colleges"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#101B3B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#3157D5]"
        >
          College Finder
          <ArrowRight size={17} />
        </Link>

      </section>

    </div>
  )
}

export default CollegeDetails