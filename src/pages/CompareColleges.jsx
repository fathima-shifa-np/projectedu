import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  GitCompareArrows,
  ArrowLeft,
  GraduationCap,
  MapPin,
  Landmark,
  BookOpen,
  Building2,
  X,
} from 'lucide-react'

import { colleges } from '../data/colleges.js'

function CompareColleges() {
  const savedIds = JSON.parse(
    localStorage.getItem('compareColleges') || '[]'
  )

  const [collegeOne, setCollegeOne] = useState(
    savedIds[0] ? String(savedIds[0]) : ''
  )

  const [collegeTwo, setCollegeTwo] = useState(
    savedIds[1] ? String(savedIds[1]) : ''
  )

  const [compared, setCompared] = useState(
    savedIds.length === 2
  )

  const [message, setMessage] = useState('')

  const firstCollege = colleges.find(
    (college) => String(college.id) === collegeOne
  )

  const secondCollege = colleges.find(
    (college) => String(college.id) === collegeTwo
  )

  function handleCompare() {
    if (!collegeOne || !collegeTwo) {
      setMessage('Please select two colleges.')
      setCompared(false)
      return
    }

    if (collegeOne === collegeTwo) {
      setMessage('Please select two different colleges.')
      setCompared(false)
      return
    }

    localStorage.setItem(
      'compareColleges',
      JSON.stringify([collegeOne, collegeTwo])
    )

    setMessage('')
    setCompared(true)
  }

  function clearSelection() {
    setCollegeOne('')
    setCollegeTwo('')
    setCompared(false)
    setMessage('')

    localStorage.removeItem('compareColleges')
  }

  const comparisonItems = [
    {
      label: 'College Name',
      icon: Building2,
      getValue: (college) => college.name,
    },
    {
      label: 'District',
      icon: MapPin,
      getValue: (college) => college.district,
    },
    {
      label: 'University',
      icon: Landmark,
      getValue: (college) => college.university,
    },
    {
      label: 'College Type',
      icon: GraduationCap,
      getValue: (college) => college.type,
    },
    {
      label: 'Available Courses',
      icon: BookOpen,
      getValue: (college) => college.courses,
    },
  ]

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Header */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

        <div>
          <Link
            to="/colleges"
            className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#3157D5] hover:text-[#19B6C9]"
          >
            <ArrowLeft size={16} />
            Back to College Finder
          </Link>

          <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#3157D5]">
            Make Better Decisions
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#101B3B]">
            Compare Colleges
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
            Compare two colleges side by side and find the institution
            that matches your preferences.
          </p>
        </div>

        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#3157D5]/10 text-[#3157D5]">
          <GitCompareArrows size={28} />
        </div>

      </section>


      {/* College Selection */}
      <section className="rounded-xl border border-[#E5E9F2] bg-white p-5 md:p-7">

        <div className="mb-6">
          <h2 className="text-lg font-bold text-[#101B3B]">
            Select Colleges
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Choose two different colleges to compare their details.
          </p>
        </div>


        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {/* First College */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#26334D]">
              First College
            </label>

            <select
              value={collegeOne}
              onChange={(e) => {
                setCollegeOne(e.target.value)
                setCompared(false)
                setMessage('')
              }}
              className="w-full rounded-lg border border-[#E5E9F2] bg-[#F5F7FC] px-4 py-3.5 text-sm text-[#26334D] outline-none transition focus:border-[#3157D5] focus:ring-4 focus:ring-[#3157D5]/10"
            >
              <option value="">Select First College</option>

              {colleges.map((college) => (
                <option
                  key={college.id}
                  value={college.id}
                  disabled={String(college.id) === collegeTwo}
                >
                  {college.name}
                </option>
              ))}
            </select>
          </div>


          {/* Second College */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#26334D]">
              Second College
            </label>

            <select
              value={collegeTwo}
              onChange={(e) => {
                setCollegeTwo(e.target.value)
                setCompared(false)
                setMessage('')
              }}
              className="w-full rounded-lg border border-[#E5E9F2] bg-[#F5F7FC] px-4 py-3.5 text-sm text-[#26334D] outline-none transition focus:border-[#3157D5] focus:ring-4 focus:ring-[#3157D5]/10"
            >
              <option value="">Select Second College</option>

              {colleges.map((college) => (
                <option
                  key={college.id}
                  value={college.id}
                  disabled={String(college.id) === collegeOne}
                >
                  {college.name}
                </option>
              ))}
            </select>
          </div>

        </div>


        {/* Error Message */}
        {message && (
          <p className="mt-4 text-sm font-medium text-red-500">
            {message}
          </p>
        )}


        {/* Buttons */}
        <div className="mt-6 flex flex-wrap gap-3 border-t border-[#E5E9F2] pt-5">

          <button
            onClick={handleCompare}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#3157D5] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2648BD]"
          >
            <GitCompareArrows size={17} />
            Compare Colleges
          </button>

          <button
            onClick={clearSelection}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5E9F2] bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:border-red-300 hover:text-red-500"
          >
            <X size={16} />
            Clear Selection
          </button>

        </div>

      </section>


      {/* Comparison Results */}
      {compared && firstCollege && secondCollege && (

        <section>

          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#3157D5]">
              Side-by-Side Analysis
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#101B3B]">
              College Comparison
            </h2>
          </div>


          {/* College Cards */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {[firstCollege, secondCollege].map((college, index) => (

              <div
                key={college.id}
                className="rounded-xl border border-[#E5E9F2] bg-white p-5"
              >

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3157D5]/10 text-[#3157D5]">
                  <GraduationCap size={23} />
                </div>

                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#3157D5]">
                  College {index + 1}
                </p>

                <h3 className="mt-2 text-lg font-bold text-[#101B3B]">
                  {college.name}
                </h3>

                <Link
                  to={`/colleges/${college.id}`}
                  className="mt-4 inline-flex items-center text-sm font-semibold text-[#3157D5] hover:text-[#19B6C9]"
                >
                  View College Details
                </Link>

              </div>

            ))}

          </div>


          {/* Comparison Table */}
          <div className="mt-6 overflow-hidden rounded-xl border border-[#E5E9F2] bg-white">

            <div className="border-b border-[#E5E9F2] p-5">
              <h3 className="font-bold text-[#101B3B]">
                Comparison Details
              </h3>
            </div>


            <div className="divide-y divide-[#E5E9F2]">

              {comparisonItems.map((item) => {
                const Icon = item.icon

                const firstValue = item.getValue(firstCollege)
                const secondValue = item.getValue(secondCollege)

                return (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 md:grid-cols-2"
                  >

                    {/* First College Value */}
                    <div className="border-b border-[#E5E9F2] p-5 md:border-b-0 md:border-r">

                      <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                        <Icon size={15} />
                        {item.label}
                      </p>

                      {Array.isArray(firstValue) ? (
                        <div className="flex flex-wrap gap-2">
                          {firstValue.map((course) => (
                            <span
                              key={course}
                              className="rounded-md bg-[#3157D5]/10 px-3 py-1.5 text-xs font-medium text-[#3157D5]"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm font-semibold leading-6 text-[#26334D]">
                          {firstValue}
                        </p>
                      )}

                    </div>


                    {/* Second College Value */}
                    <div className="p-5">

                      <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                        <Icon size={15} />
                        {item.label}
                      </p>

                      {Array.isArray(secondValue) ? (
                        <div className="flex flex-wrap gap-2">
                          {secondValue.map((course) => (
                            <span
                              key={course}
                              className="rounded-md bg-[#19B6C9]/10 px-3 py-1.5 text-xs font-medium text-[#128B9A]"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm font-semibold leading-6 text-[#26334D]">
                          {secondValue}
                        </p>
                      )}

                    </div>

                  </div>
                )
              })}

            </div>

          </div>

        </section>

      )}


      {/* Initial Empty State */}
      {!compared && !message && (
        <div className="rounded-xl border border-dashed border-[#CBD3E3] bg-white px-6 py-12 text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#3157D5]/10 text-[#3157D5]">
            <GitCompareArrows size={25} />
          </div>

          <h3 className="mt-5 text-lg font-bold text-[#101B3B]">
            Ready to Compare?
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            Select two colleges above and click Compare Colleges
            to explore their differences.
          </p>

        </div>
      )}

    </div>
  )
}

export default CompareColleges