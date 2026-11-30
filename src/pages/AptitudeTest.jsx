import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Trophy,
  GraduationCap,
  ArrowLeft,
  ArrowRight,
  Check,
  RotateCcw,
  BookOpen,
  ChartNoAxesColumnIncreasing,
  ClipboardCheck,
  Sparkles,
} from 'lucide-react'

import { aptitudeQuestions } from '../data/aptitudeQuestions'
import { getCourseRecommendations } from '../utils/courseRecommendations'

function AptitudeTest() {
  const [currentQuestion, setCurrentQuestion] = useState(() => {
    return Number(sessionStorage.getItem('aptitudeCurrentQuestion')) || 0
  })

  const [answers, setAnswers] = useState(() => {
    return JSON.parse(sessionStorage.getItem('aptitudeAnswers')) || {}
  })

  const [showResults, setShowResults] = useState(() => {
    return sessionStorage.getItem('aptitudeShowResults') === 'true'
  })

  const [error, setError] = useState('')

  useEffect(() => {
    sessionStorage.setItem('aptitudeCurrentQuestion', currentQuestion)
    sessionStorage.setItem('aptitudeAnswers', JSON.stringify(answers))
    sessionStorage.setItem('aptitudeShowResults', showResults)
  }, [currentQuestion, answers, showResults])

  const question = aptitudeQuestions[currentQuestion]
  const totalQuestions = aptitudeQuestions.length

  const handleAnswer = (optionIndex) => {
    setAnswers({
      ...answers,
      [question.id]: optionIndex,
    })

    setError('')
  }

  const handleNext = () => {
    if (answers[question.id] === undefined) {
      setError('Please answer the question before continuing.')
      return
    }

    setError('')

    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setError('')
    }
  }

  const handleSubmit = () => {
    if (Object.keys(answers).length !== totalQuestions) {
      alert('Please answer all 30 questions before submitting.')
      return
    }

    setShowResults(true)
  }

  const handleRetake = () => {
    sessionStorage.removeItem('aptitudeCurrentQuestion')
    sessionStorage.removeItem('aptitudeAnswers')
    sessionStorage.removeItem('aptitudeShowResults')

    setCurrentQuestion(0)
    setAnswers({})
    setShowResults(false)
    setError('')
  }

  const progress = ((currentQuestion + 1) / totalQuestions) * 100

  // RESULTS PAGE
  if (showResults) {
    const { topInterests, recommendations } =
      getCourseRecommendations(answers)

    const maxInterestScore = Math.max(
      1,
      ...topInterests.map((interest) => interest.score)
    )

    return (
      <div className="min-h-screen bg-[#F5F7FC] px-4 py-8 md:py-10">
        <div className="mx-auto max-w-7xl space-y-8">

          {/* Hero Section */}
          <section className="relative overflow-hidden rounded-2xl bg-[#101B3B] px-6 py-8 text-white md:px-9 md:py-10">

            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="absolute -right-5 -top-9 h-44 w-44 rounded-full border border-white/10" />

            <div className="relative z-10 max-w-3xl">

              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#19B6C9]">
                <Trophy size={25} />
              </div>

              <p className="text-sm font-semibold uppercase tracking-[1.5px] text-[#19B6C9]">
                Assessment Completed
              </p>

              <h1 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">
                Your Assessment Results
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
                Discover your interests, understand your strengths
                and explore courses that match your preferences.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">

                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-4 py-3">
                  <ClipboardCheck size={18} className="text-[#19B6C9]" />
                  <span className="text-sm font-medium">
                    {totalQuestions} Questions Completed
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-4 py-3">
                  <Check size={18} className="text-[#19B6C9]" />
                  <span className="text-sm font-medium">
                    Assessment Submitted
                  </span>
                </div>

              </div>
            </div>
          </section>

          {/* Top Interests */}
          <section className="rounded-xl border border-[#E5E9F2] bg-white p-5 md:p-7">

            <div className="mb-7">
              <p className="text-sm font-semibold uppercase tracking-[1.5px] text-[#3157D5]">
                Your Profile
              </p>

              <h2 className="mt-2 text-2xl font-bold text-[#101B3B]">
                Your Strongest Interests
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Areas that appeared most frequently in your answers.
              </p>
            </div>

            <div className="space-y-6">
              {topInterests.map((interest, index) => (
                <div key={interest.name}>

                  <div className="mb-3 flex items-center justify-between gap-3">

                    <div className="flex items-center gap-3">

                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#3157D5]/10 text-sm font-bold text-[#3157D5]">
                        {index + 1}
                      </span>

                      <h3 className="text-sm font-semibold text-[#26334D] md:text-base">
                        {interest.name}
                      </h3>

                    </div>

                    <span className="text-sm font-bold text-[#3157D5]">
                      {interest.score}
                    </span>

                  </div>

                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F1F3F9]">

                    <div
                      className="h-full rounded-full bg-[#3157D5] transition-all duration-700"
                      style={{
                        width: `${
                          (interest.score / maxInterestScore) * 100
                        }%`,
                      }}
                    />

                  </div>

                </div>
              ))}
            </div>

            <p className="mt-6 text-xs text-slate-400">
              Bars show relative interest scores, not percentages.
            </p>

          </section>

          {/* Course Recommendations */}
          <section>

            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-[1.5px] text-[#3157D5]">
                Explore Your Options
              </p>

              <h2 className="mt-2 text-2xl font-bold text-[#101B3B] md:text-3xl">
                Recommended Courses
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Courses matched with your interests and preferences.
              </p>
            </div>

            {recommendations.length > 0 ? (

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                {recommendations.map((course, index) => (

                  <div
                    key={course.name}
                    className="group flex flex-col rounded-xl border border-[#E5E9F2] bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-[#3157D5]/30 hover:shadow-lg hover:shadow-[#101B3B]/5 md:p-6"
                  >

                    <div className="flex items-start justify-between gap-3">

                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#3157D5]">
                          Recommendation #{index + 1}
                        </span>

                        <h3 className="mt-2 text-xl font-bold text-[#101B3B]">
                          {course.name}
                        </h3>
                      </div>

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3157D5]/10 text-[#3157D5]">
                        <GraduationCap size={23} />
                      </div>

                    </div>

                    <div className="mt-5 rounded-xl border border-[#19B6C9]/20 bg-[#19B6C9]/10 p-4">

                      <p className="text-xs font-semibold uppercase tracking-wider text-[#128B9A]">
                        Match Points
                      </p>

                      <p className="mt-1 text-2xl font-bold text-[#101B3B]">
                        {course.score}
                      </p>

                    </div>

                    <div className="mt-5">

                      <p className="mb-3 text-sm font-semibold text-[#26334D]">
                        Why this course?
                      </p>

                      <div className="flex flex-wrap gap-2">

                        {course.reasons.map((reason) => (
                          <span
                            key={reason}
                            className="rounded-lg border border-[#E5E9F2] bg-[#F5F7FC] px-3 py-2 text-xs font-medium text-slate-600"
                          >
                            {reason}
                          </span>
                        ))}

                      </div>

                    </div>

                    <Link
                      to={`/colleges?course=${encodeURIComponent(course.name)}`}
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#3157D5] py-3 text-sm font-semibold text-white transition hover:bg-[#2648BD]"
                    >
                      Explore Colleges
                      <ArrowRight size={17} />
                    </Link>

                  </div>

                ))}

              </div>

            ) : (

              <div className="rounded-xl border border-[#E5E9F2] bg-white p-8 text-center">
                <p className="text-sm text-slate-500">
                  No course recommendations available.
                </p>
              </div>

            )}

          </section>

          {/* Disclaimer */}
          <section className="rounded-xl border border-[#E5E9F2] bg-white p-5">

            <div className="flex items-start gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#3157D5]/10 text-[#3157D5]">
                <BookOpen size={20} />
              </div>

              <div>
                <h3 className="font-semibold text-[#101B3B]">
                  Important Note
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  These recommendations are based on your selected
                  interests and preferences. They are intended as
                  guidance, not guaranteed predictions. Always check
                  course eligibility before applying.
                </p>
              </div>

            </div>

          </section>

          {/* Action Buttons */}
          <div className="flex flex-col justify-center gap-3 sm:flex-row">

            <button
              onClick={handleRetake}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5E9F2] bg-white px-6 py-3 text-sm font-semibold text-[#26334D] transition hover:border-[#3157D5]/30 hover:bg-[#F5F7FC]"
            >
              <RotateCcw size={17} />
              Retake Assessment
            </button>

            <Link
              to="/aptitude"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3157D5] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2648BD]"
            >
              Back to Aptitude
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>
      </div>
    )
  }

  // QUESTION PAGE
  return (
    <div className="min-h-screen bg-[#F5F7FC] px-4 py-8 md:py-10">

      <div className="mx-auto max-w-4xl space-y-7">

        {/* Header */}
        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>

            <Link
              to="/aptitude"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#3157D5] transition hover:text-[#2648BD]"
            >
              <ArrowLeft size={16} />
              Back to Aptitude
            </Link>

            <h1 className="mt-3 text-2xl font-bold text-[#101B3B] md:text-3xl">
              Aptitude Assessment
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Answer each question to discover your interests and strengths.
            </p>

          </div>

          <div className="rounded-xl border border-[#E5E9F2] bg-white px-5 py-3 sm:text-right">

            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Question
            </p>

            <p className="mt-1 text-xl font-bold text-[#3157D5]">
              {currentQuestion + 1} / {totalQuestions}
            </p>

          </div>

        </section>

        {/* Progress */}
        <section className="rounded-xl border border-[#E5E9F2] bg-white p-5">

          <div className="mb-3 flex items-center justify-between gap-3">

            <p className="text-sm font-semibold text-[#26334D]">
              Assessment Progress
            </p>

            <p className="text-sm font-bold text-[#3157D5]">
              {Math.round(progress)}%
            </p>

          </div>

          <div className="h-2.5 overflow-hidden rounded-full bg-[#F1F3F9]">

            <div
              className="h-full rounded-full bg-[#3157D5] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />

          </div>

        </section>

        {/* Question Card */}
        <section className="rounded-xl border border-[#E5E9F2] bg-white p-5 md:p-8">

          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">

            <span className="inline-flex items-center gap-2 rounded-lg bg-[#3157D5]/10 px-4 py-2 text-sm font-semibold text-[#3157D5]">
              <Sparkles size={16} />
              {question.category}
            </span>

            <span className="text-xs font-medium text-slate-400">
              Question {currentQuestion + 1} of {totalQuestions}
            </span>

          </div>

          <h2 className="text-xl font-bold leading-relaxed text-[#101B3B] md:text-2xl">
            {question.question}
          </h2>

          {/* Options */}
          <div className="mt-8 space-y-3">

            {question.options.map((option, index) => {

              const isSelected = answers[question.id] === index

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition duration-200 ${
                    isSelected
                      ? 'border-[#3157D5] bg-[#3157D5]/5'
                      : 'border-[#E5E9F2] bg-white hover:border-[#3157D5]/40 hover:bg-[#F5F7FC]'
                  }`}
                >

                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition ${
                      isSelected
                        ? 'bg-[#3157D5] text-white'
                        : 'bg-[#F1F3F9] text-slate-600'
                    }`}
                  >
                    {String.fromCharCode(65 + index)}
                  </span>

                  <span
                    className={`flex-1 text-sm font-medium leading-6 ${
                      isSelected ? 'text-[#101B3B]' : 'text-[#26334D]'
                    }`}
                  >
                    {option.text}
                  </span>

                  {isSelected && (
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#3157D5] text-white">
                      <Check size={14} />
                    </span>
                  )}

                </button>
              )
            })}

          </div>

          {/* Error */}
          {error && (
            <p className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
              {error}
            </p>
          )}

          {/* Navigation */}
          <div className="mt-9 flex items-center justify-between gap-3 border-t border-[#E5E9F2] pt-6">

            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="inline-flex items-center gap-2 rounded-xl border border-[#E5E9F2] px-4 py-3 text-sm font-semibold text-[#26334D] transition hover:bg-[#F5F7FC] disabled:cursor-not-allowed disabled:opacity-40 sm:px-6"
            >
              <ArrowLeft size={17} />
              Previous
            </button>

            {currentQuestion === totalQuestions - 1 ? (

              <button
                onClick={handleSubmit}
                className="inline-flex items-center gap-2 rounded-xl bg-[#3157D5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2648BD] sm:px-7"
              >
                Submit Assessment
                <Check size={17} />
              </button>

            ) : (

              <button
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-xl bg-[#3157D5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2648BD] sm:px-7"
              >
                Next
                <ArrowRight size={17} />
              </button>

            )}

          </div>

        </section>

        {/* Answered Count */}
        <div className="flex items-center justify-center gap-2 text-sm text-slate-500">

          <ChartNoAxesColumnIncreasing size={17} className="text-[#3157D5]" />

          <p>
            <span className="font-semibold text-[#3157D5]">
              {Object.keys(answers).length}
            </span>
            {' '}of {totalQuestions} questions answered
          </p>

        </div>

      </div>
    </div>
  )
}

export default AptitudeTest