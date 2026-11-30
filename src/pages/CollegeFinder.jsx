import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Search,
  Building2,
  MapPin,
  GraduationCap,
  ArrowRight,
  SlidersHorizontal,
  RotateCcw,
  BookOpen,
  Landmark,
  X,
  GitCompareArrows,
  Check,
} from 'lucide-react'

import { colleges } from '../data/colleges.js'

function CollegeFinder() {
  const [searchParams] = useSearchParams()
  const selectedCourse = searchParams.get('course') || ''

  const [search, setSearch] = useState('')
  const [district, setDistrict] = useState('All Districts')
  const [university, setUniversity] = useState('All Universities')
  const [type, setType] = useState('All Types')

  // Compare Colleges State
  const [compareIds, setCompareIds] = useState(() => {
    try {
      const savedIds = JSON.parse(
        localStorage.getItem('compareColleges') || '[]'
      )

      return savedIds.map(String).slice(0, 2)
    } catch {
      return []
    }
  })

  const [compareMessage, setCompareMessage] = useState('')

  // Sync comparison selection
  useEffect(() => {
    function syncCompareIds() {
      try {
        const savedIds = JSON.parse(
          localStorage.getItem('compareColleges') || '[]'
        )

        setCompareIds(savedIds.map(String).slice(0, 2))
      } catch {
        setCompareIds([])
      }
    }

    window.addEventListener('storage', syncCompareIds)
    window.addEventListener('compareUpdated', syncCompareIds)

    return () => {
      window.removeEventListener('storage', syncCompareIds)
      window.removeEventListener('compareUpdated', syncCompareIds)
    }
  }, [])

  const districts = [
    ...new Set(colleges.map((college) => college.district)),
  ].sort()

  const universities = [
    ...new Set(colleges.map((college) => college.university)),
  ].sort()

  const types = [
    ...new Set(colleges.map((college) => college.type)),
  ].sort()

  // Filter Colleges
  const filteredColleges = colleges.filter((college) => {
    const searchText = search.toLowerCase()

    const matchesSearch =
      college.name.toLowerCase().includes(searchText) ||
      college.courses.some((course) =>
        course.toLowerCase().includes(searchText)
      )

    const matchesDistrict =
      district === 'All Districts' ||
      college.district === district

    const matchesUniversity =
      university === 'All Universities' ||
      college.university === university

    const matchesType =
      type === 'All Types' ||
      college.type === type

    const matchesRecommendedCourse =
      !selectedCourse ||
      college.courses.some(
        (course) =>
          course.toLowerCase() === selectedCourse.toLowerCase()
      )

    return (
      matchesSearch &&
      matchesDistrict &&
      matchesUniversity &&
      matchesType &&
      matchesRecommendedCourse
    )
  })

  // Add or Remove College from Comparison
  function toggleCompare(id) {
    const collegeId = String(id)

    let updatedIds

    if (compareIds.includes(collegeId)) {
      updatedIds = compareIds.filter(
        (item) => item !== collegeId
      )
    } else {
      if (compareIds.length >= 2) {
        setCompareMessage(
          'You can compare only 2 colleges at a time.'
        )
        return
      }

      updatedIds = [...compareIds, collegeId]
    }

    setCompareIds(updatedIds)

    localStorage.setItem(
      'compareColleges',
      JSON.stringify(updatedIds)
    )

    window.dispatchEvent(new Event('compareUpdated'))

    setCompareMessage('')
  }

  // Clear Comparison
  function clearComparison() {
    setCompareIds([])
    setCompareMessage('')

    localStorage.removeItem('compareColleges')

    window.dispatchEvent(new Event('compareUpdated'))
  }

  // Reset Filters
  function resetFilters() {
    setSearch('')
    setDistrict('All Districts')
    setUniversity('All Universities')
    setType('All Types')
  }

  const activeFilters =
    search ||
    district !== 'All Districts' ||
    university !== 'All Universities' ||
    type !== 'All Types'

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-[#101B3B] px-6 py-8 text-white md:px-9 md:py-10">

        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -right-4 -top-12 h-48 w-48 rounded-full border border-white/10" />

        <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
              <Building2 size={15} className="text-[#19B6C9]" />

              <span className="text-xs font-semibold tracking-wide text-slate-200">
                COLLEGE DISCOVERY
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              Discover Colleges.
              <span className="block text-[#19B6C9]">
                Shape Your Future.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 md:text-base">
              Explore higher education opportunities across Kerala.
              Find institutions and courses that match your academic interests.
            </p>

          </div>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-3 lg:min-w-[300px]">

            <div className="rounded-xl border border-white/10 bg-white/10 p-4 text-center">
              <p className="text-2xl font-bold">
                {colleges.length}
              </p>
              <p className="mt-1 text-[11px] text-slate-300">
                Listings
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/10 p-4 text-center">
              <p className="text-2xl font-bold">
                {districts.length}
              </p>
              <p className="mt-1 text-[11px] text-slate-300">
                Districts
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/10 p-4 text-center">
              <p className="text-2xl font-bold">
                {universities.length}
              </p>
              <p className="mt-1 text-[11px] text-slate-300">
                Universities
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* Search and Filters */}
      <section className="rounded-xl border border-[#E5E9F2] bg-white p-5 md:p-7">

        <div className="mb-6 flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3157D5]/10 text-[#3157D5]">
            <SlidersHorizontal size={21} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#101B3B]">
              Find Your College
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Search and filter to discover the right institution.
            </p>
          </div>

        </div>


        {/* Search Input */}
        <div className="relative">

          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search college name or course..."
            aria-label="Search colleges by name or course"
            className="w-full rounded-lg border border-[#E5E9F2] bg-[#F5F7FC] py-3.5 pl-12 pr-11 text-sm text-[#26334D] outline-none transition placeholder:text-slate-400 focus:border-[#3157D5] focus:bg-white focus:ring-4 focus:ring-[#3157D5]/10"
          />

          {search && (
            <button
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#101B3B]"
            >
              <X size={18} />
            </button>
          )}

        </div>


        {/* Filter Dropdowns */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#26334D]">
              District
            </label>

            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full rounded-lg border border-[#E5E9F2] bg-white px-4 py-3 text-sm text-slate-600 outline-none transition focus:border-[#3157D5] focus:ring-4 focus:ring-[#3157D5]/10"
            >
              <option>All Districts</option>

              {districts.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>


          <div>
            <label className="mb-2 block text-sm font-semibold text-[#26334D]">
              University
            </label>

            <select
              value={university}
              onChange={(e) => setUniversity(e.target.value)}
              className="w-full rounded-lg border border-[#E5E9F2] bg-white px-4 py-3 text-sm text-slate-600 outline-none transition focus:border-[#3157D5] focus:ring-4 focus:ring-[#3157D5]/10"
            >
              <option>All Universities</option>

              {universities.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>


          <div>
            <label className="mb-2 block text-sm font-semibold text-[#26334D]">
              College Type
            </label>

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-lg border border-[#E5E9F2] bg-white px-4 py-3 text-sm text-slate-600 outline-none transition focus:border-[#3157D5] focus:ring-4 focus:ring-[#3157D5]/10"
            >
              <option>All Types</option>

              {types.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

        </div>


        {/* Reset Filters */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E9F2] pt-4">

          <p className="text-xs text-slate-400">
            Refine your search using the available filters.
          </p>

          <button
            onClick={resetFilters}
            disabled={!activeFilters}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#3157D5] transition hover:text-[#19B6C9] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw size={15} />
            Reset Filters
          </button>

        </div>

      </section>


      {/* College Results */}
      <section>

        {/* Results Heading and Separate Compare Button */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#3157D5]">
              Explore Opportunities
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#101B3B]">
              Colleges in Kerala
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Discover institutions that match your interests.
            </p>
          </div>

          {/* Separate Compare Colleges Button */}
          <Link
            to="/compare-colleges"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#3157D5] bg-white px-5 py-3 text-sm font-semibold text-[#3157D5] transition hover:bg-[#3157D5] hover:text-white"
          >
            <GitCompareArrows size={17} />
            Compare Colleges
          </Link>

        </div>


        <div className="mb-6 w-fit rounded-lg border border-[#3157D5]/15 bg-[#3157D5]/5 px-4 py-2.5">
          <p className="text-sm font-semibold text-[#3157D5]">
            {filteredColleges.length} Results Found
          </p>
        </div>


        {/* College Cards */}
        {filteredColleges.length > 0 ? (

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

            {filteredColleges.map((college) => (

              <div
                key={college.id}
                className="group flex flex-col rounded-xl border border-[#E5E9F2] bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-[#3157D5]/30 hover:shadow-lg hover:shadow-[#101B3B]/5"
              >

                {/* Card Header */}
                <div className="flex items-center justify-between">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3157D5]/10 text-[#3157D5]">
                    <GraduationCap size={23} />
                  </div>

                  <span className="rounded-full border border-[#19B6C9]/20 bg-[#19B6C9]/10 px-3 py-1 text-[10px] font-semibold text-[#128B9A]">
                    {college.type}
                  </span>

                </div>


                {/* College Information */}
                <div className="mt-5 flex-1">

                  <h3 className="text-base font-bold leading-snug text-[#101B3B] transition group-hover:text-[#3157D5]">
                    {college.name}
                  </h3>

                  <div className="mt-3 space-y-2">

                    <p className="flex items-center gap-2 text-xs text-slate-500">
                      <MapPin size={15} className="shrink-0 text-[#19B6C9]" />
                      {college.district}
                    </p>

                    <p className="flex items-start gap-2 text-xs leading-5 text-slate-500">
                      <Landmark size={15} className="mt-0.5 shrink-0 text-[#19B6C9]" />
                      {college.university}
                    </p>

                  </div>

                </div>


                {/* Courses */}
                <div className="mt-5 border-t border-[#E5E9F2] pt-4">

                  <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <BookOpen size={13} />
                    Available Courses
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">

                    {college.courses.map((course) => (
                      <span
                        key={course}
                        className="rounded-md bg-[#F5F7FC] px-2.5 py-1.5 text-[10px] font-medium text-[#526078]"
                      >
                        {course}
                      </span>
                    ))}

                  </div>

                </div>


                {/* View Details Button */}
                <Link
                  to={`/colleges/${college.id}`}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#3157D5] py-3 text-xs font-semibold text-white transition hover:bg-[#2648BD]"
                >
                  View College Details

                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>


                {/* Add to Compare Button */}
                <button
                  onClick={() => toggleCompare(college.id)}
                  className={`mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border py-3 text-xs font-semibold transition ${
                    compareIds.includes(String(college.id))
                      ? 'border-[#3157D5] bg-[#3157D5]/10 text-[#3157D5]'
                      : 'border-[#E5E9F2] bg-white text-[#26334D] hover:border-[#3157D5] hover:text-[#3157D5]'
                  }`}
                >
                  {compareIds.includes(String(college.id)) ? (
                    <>
                      <Check size={15} />
                      Added to Compare
                    </>
                  ) : (
                    <>
                      <GitCompareArrows size={15} />
                      Add to Compare
                    </>
                  )}
                </button>

              </div>

            ))}

          </div>

        ) : (

          /* Empty State */
          <div className="rounded-xl border border-[#E5E9F2] bg-white px-6 py-14 text-center">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#3157D5]/10 text-[#3157D5]">
              <Search size={25} />
            </div>

            <h3 className="mt-5 text-lg font-bold text-[#101B3B]">
              No Colleges Found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              We couldn't find any colleges matching your search.
              Try changing your filters or searching for another course.
            </p>

            <button
              onClick={resetFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#3157D5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2648BD]"
            >
              <RotateCcw size={16} />
              Clear Filters
            </button>

          </div>

        )}

        <p className="mt-6 text-center text-xs leading-5 text-slate-400">
          College information currently uses demo data for frontend development.
          Official records will be added during database integration.
        </p>

      </section>


      {/* Compare Colleges Sticky Bar */}
      {compareIds.length > 0 && (

        <div className="sticky bottom-4 z-20 rounded-xl border border-[#E5E9F2] bg-white p-4 shadow-xl">

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

            <div>
              <p className="font-bold text-[#101B3B]">
                {compareIds.length} of 2 Colleges Selected
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Select two colleges to compare their details.
              </p>

              {compareMessage && (
                <p className="mt-2 text-xs text-red-500">
                  {compareMessage}
                </p>
              )}
            </div>


            <div className="flex flex-wrap gap-2">

              <button
                onClick={clearComparison}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5E9F2] px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-red-300 hover:text-red-500"
              >
                <X size={16} />
                Clear
              </button>

              <Link
                to="/compare-colleges"
                onClick={(e) => {
                  if (compareIds.length !== 2) {
                    e.preventDefault()

                    setCompareMessage(
                      'Please select 2 colleges to compare.'
                    )
                  }
                }}
                className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white transition ${
                  compareIds.length === 2
                    ? 'bg-[#3157D5] hover:bg-[#2648BD]'
                    : 'cursor-not-allowed bg-slate-400'
                }`}
              >
                <GitCompareArrows size={17} />
                Compare Colleges
                <ArrowRight size={16} />
              </Link>

            </div>

          </div>

        </div>

      )}

    </div>
  )
}

export default CollegeFinder