import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Code2,
  Server,
  Layers,
  BarChart3,
  Palette,
  Target,
  Check,
  Plus,
  ArrowRight,
  BookOpen,
  Route,
  RotateCcw,
  Sparkles,
  GraduationCap,
  LoaderCircle,
  AlertCircle,
  ExternalLink,
  Lightbulb,
} from 'lucide-react'

const careerSkills = {
  'Frontend Developer': [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Tailwind CSS',
    'Git & GitHub',
    'TypeScript',
    'REST API',
  ],

  'Backend Developer': [
    'JavaScript',
    'Node.js',
    'Express.js',
    'MongoDB',
    'SQL',
    'REST API',
    'Git & GitHub',
    'Authentication',
  ],

  'Full Stack Developer': [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Tailwind CSS',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Git & GitHub',
    'REST API',
  ],

  'Data Analyst': [
    'Python',
    'SQL',
    'Excel',
    'Statistics',
    'Power BI',
    'Data Visualization',
    'Data Cleaning',
  ],

  'UI/UX Designer': [
    'Figma',
    'Wireframing',
    'Prototyping',
    'User Research',
    'Visual Design',
    'Typography',
    'Color Theory',
  ],
}

const careerIcons = {
  'Frontend Developer': Code2,
  'Backend Developer': Server,
  'Full Stack Developer': Layers,
  'Data Analyst': BarChart3,
  'UI/UX Designer': Palette,
}

function SkillGap() {
  const [selectedCareer, setSelectedCareer] = useState('')
  const [selectedSkills, setSelectedSkills] = useState([])

  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Select or remove a skill
  const toggleSkill = (skill) => {
    setSelectedSkills((previous) =>
      previous.includes(skill)
        ? previous.filter((item) => item !== skill)
        : [...previous, skill]
    )

    setAnalysis(null)
    setError('')
  }

  // Send student data to backend for AI analysis
  const handleAnalyze = async () => {
    if (!selectedCareer) {
      setError('Please select your target career.')
      return
    }

    if (selectedSkills.length === 0) {
      setError('Please select at least one skill.')
      return
    }

    setLoading(true)
    setError('')
    setAnalysis(null)

    try {
      const response = await fetch('/api/skill-gap/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          career: selectedCareer,
          currentSkills: selectedSkills,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || 'Unable to analyse your skills.'
        )
      }

      setAnalysis(data)

    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Unable to connect to the server. Please try again when the backend is available.'
          : err.message
      )
    } finally {
      setLoading(false)
    }
  }

  // Start a fresh analysis
  const handleNewAnalysis = () => {
    setAnalysis(null)
    setSelectedSkills([])
    setSelectedCareer('')
    setError('')
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-[#101B3B] px-6 py-8 text-white md:px-9 md:py-10">

        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -right-4 -top-12 h-48 w-48 rounded-full border border-white/10" />

        <div className="relative z-10 max-w-3xl">

          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
            <Sparkles size={15} className="text-[#19B6C9]" />
            <span className="text-xs font-semibold tracking-wide text-slate-200">
              AI-POWERED CAREER GUIDANCE
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight md:text-4xl">
            Skill Gap Analyzer
            <span className="block text-[#19B6C9]">
              Build Your Career Path.
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
            Discover your existing skills, identify areas for improvement
            and receive a personalized learning roadmap powered by AI.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">

            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-4 py-3">
              <Target size={18} className="text-[#19B6C9]" />
              <span className="text-sm font-medium">
                Career Selection
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-4 py-3">
              <BarChart3 size={18} className="text-[#19B6C9]" />
              <span className="text-sm font-medium">
                AI Skill Analysis
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-4 py-3">
              <Route size={18} className="text-[#19B6C9]" />
              <span className="text-sm font-medium">
                Personalized Roadmap
              </span>
            </div>

          </div>

        </div>

      </section>


      {/* Career Selection */}
      <section className="rounded-xl border border-[#E5E9F2] bg-white p-5 md:p-7">

        <div className="mb-6">

          <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#3157D5]">
            Step 01
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#101B3B]">
            Choose Your Target Career
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Select the career you are interested in pursuing.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

          {Object.keys(careerSkills).map((career) => {

            const Icon = careerIcons[career]
            const isSelected = selectedCareer === career

            return (
              <button
                key={career}
                type="button"
                onClick={() => {
                  setSelectedCareer(career)
                  setSelectedSkills([])
                  setAnalysis(null)
                  setError('')
                }}
                className={`group flex h-full min-h-[150px] flex-col rounded-xl border p-5 text-left transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#101B3B]/5 ${
                  isSelected
                    ? 'border-[#3157D5] bg-[#3157D5]/5 ring-1 ring-[#3157D5]/20'
                    : 'border-[#E5E9F2] bg-white hover:border-[#3157D5]/30'
                }`}
              >

                <div className="flex items-center justify-between">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3157D5]/10 text-[#3157D5]">
                    <Icon size={22} />
                  </div>

                  {isSelected && (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3157D5] text-white">
                      <Check size={14} />
                    </span>
                  )}

                </div>

                <div className="mt-5 flex-1">

                  <h3 className="font-bold text-[#101B3B] transition group-hover:text-[#3157D5]">
                    {career}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    {careerSkills[career].length} suggested skills
                  </p>

                </div>

              </button>
            )
          })}

        </div>

      </section>


      {/* Skill Selection */}
      {selectedCareer && (

        <section className="rounded-xl border border-[#E5E9F2] bg-white p-5 md:p-7">

          <div className="mb-6">

            <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#3157D5]">
              Step 02
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#101B3B]">
              Select Your Current Skills
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Choose all the skills you already know or have practised.
            </p>

          </div>

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

            <span className="text-sm font-semibold text-[#26334D]">
              Skills for {selectedCareer}
            </span>

            <span className="rounded-lg border border-[#3157D5]/15 bg-[#3157D5]/5 px-3 py-2 text-xs font-semibold text-[#3157D5]">
              {selectedSkills.length} Selected
            </span>

          </div>

          <div className="flex flex-wrap gap-3">

            {careerSkills[selectedCareer].map((skill) => {

              const isSelected = selectedSkills.includes(skill)

              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
                    isSelected
                      ? 'border-[#3157D5] bg-[#3157D5] text-white'
                      : 'border-[#E5E9F2] bg-white text-[#26334D] hover:border-[#3157D5]/40 hover:bg-[#F5F7FC]'
                  }`}
                >
                  {isSelected ? (
                    <Check size={16} />
                  ) : (
                    <Plus size={16} />
                  )}

                  {skill}
                </button>
              )
            })}

          </div>

          <p className="mt-5 text-xs leading-5 text-slate-400">
            Select only the skills you are familiar with. Your selections
            will be analysed by the AI service.
          </p>


          {/* Error Message */}
          {error && (

            <div className="mt-5 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4">

              <AlertCircle size={19} className="mt-0.5 shrink-0 text-red-500" />

              <p className="text-sm leading-6 text-red-600">
                {error}
              </p>

            </div>

          )}


          {/* Analyze Button */}
          <button
            type="button"
            onClick={handleAnalyze}
            disabled={loading}
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#3157D5] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#2648BD] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >

            {loading ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                Analysing Your Skills...
              </>
            ) : (
              <>
                <Sparkles size={17} />
                Analyse My Skills with AI
                <ArrowRight size={17} />
              </>
            )}

          </button>

        </section>

      )}


      {/* Loading Information */}
      {loading && (

        <div className="rounded-xl border border-[#3157D5]/20 bg-[#3157D5]/5 p-6 text-center">

          <LoaderCircle
            size={30}
            className="mx-auto animate-spin text-[#3157D5]"
          />

          <h3 className="mt-4 font-bold text-[#101B3B]">
            AI is analysing your skills
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Preparing your skill gap analysis and personalized learning roadmap.
          </p>

        </div>

      )}


      {/* AI Analysis Results */}
      {analysis && (

        <section className="space-y-6" id="analysis-results">

          {/* Overview */}
          <div className="rounded-xl border border-[#E5E9F2] bg-white p-5 md:p-7">

            <div className="mb-6">

              <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#3157D5]">
                Step 03
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-2">

                <h2 className="text-2xl font-bold text-[#101B3B]">
                  Your AI Skill Analysis
                </h2>

                <span className="inline-flex items-center gap-1 rounded-full bg-[#19B6C9]/10 px-3 py-1 text-xs font-semibold text-[#128B9A]">
                  <Sparkles size={13} />
                  AI Generated
                </span>

              </div>

              <p className="mt-2 text-sm text-slate-500">
                Target Career: {analysis.career || selectedCareer}
              </p>

            </div>


            {/* Match Score */}
            <div className="flex flex-col items-center gap-6 rounded-xl bg-[#F5F7FC] p-6 sm:flex-row">

              <div className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-full border-[8px] border-[#3157D5]/20 bg-white">

                <span className="text-3xl font-bold text-[#3157D5]">
                  {analysis.matchPercentage ?? 0}%
                </span>

                <span className="text-xs font-medium text-slate-500">
                  Skill Match
                </span>

              </div>

              <div className="flex-1">

                <h3 className="text-xl font-bold text-[#101B3B]">
                  {analysis.summary || 'Your skill analysis is ready.'}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  This analysis identifies your existing skills and
                  the areas you can improve to work towards your
                  selected career.
                </p>

              </div>

            </div>


            {/* Skill Counts */}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div className="rounded-xl border border-[#E5E9F2] bg-white p-5">

                <div className="flex items-center gap-2 text-sm font-semibold text-[#128B9A]">
                  <Check size={17} />
                  Existing Skills
                </div>

                <p className="mt-3 text-3xl font-bold text-[#101B3B]">
                  {analysis.matchedSkills?.length || 0}
                </p>

              </div>

              <div className="rounded-xl border border-[#E5E9F2] bg-white p-5">

                <div className="flex items-center gap-2 text-sm font-semibold text-[#3157D5]">
                  <BookOpen size={17} />
                  Skills To Improve
                </div>

                <p className="mt-3 text-3xl font-bold text-[#101B3B]">
                  {analysis.missingSkills?.length || 0}
                </p>

              </div>

            </div>

          </div>


          {/* Existing Skills */}
          <div className="rounded-xl border border-[#E5E9F2] bg-white p-5 md:p-7">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#19B6C9]/10 text-[#128B9A]">
                <Check size={21} />
              </div>

              <div>
                <h3 className="font-bold text-[#101B3B]">
                  Your Existing Skills
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Skills identified in your profile.
                </p>
              </div>

            </div>

            <div className="mt-5 flex flex-wrap gap-2">

              {analysis.matchedSkills?.length > 0 ? (

                analysis.matchedSkills.map((skill) => (

                  <span
                    key={skill}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#19B6C9]/20 bg-[#19B6C9]/10 px-3 py-2 text-sm font-medium text-[#128B9A]"
                  >
                    <Check size={15} />
                    {skill}
                  </span>

                ))

              ) : (

                <p className="text-sm text-slate-500">
                  No matching skills identified.
                </p>

              )}

            </div>

          </div>


          {/* Missing Skills */}
          <div className="rounded-xl border border-[#E5E9F2] bg-white p-5 md:p-7">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3157D5]/10 text-[#3157D5]">
                <BookOpen size={21} />
              </div>

              <div>
                <h3 className="font-bold text-[#101B3B]">
                  Skills To Develop
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Areas recommended for further learning.
                </p>
              </div>

            </div>

            <div className="mt-5 space-y-3">

              {analysis.missingSkills?.length > 0 ? (

                analysis.missingSkills.map((item, index) => {

                  const skillName =
                    typeof item === 'string' ? item : item.skill

                  const description =
                    typeof item === 'string'
                      ? 'Develop this skill to strengthen your preparation for the selected career.'
                      : item.description

                  return (
                    <div
                      key={skillName}
                      className="flex items-start gap-3 rounded-xl border border-[#E5E9F2] p-4 transition hover:border-[#3157D5]/30"
                    >

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#3157D5]/10 text-sm font-bold text-[#3157D5]">
                        {index + 1}
                      </span>

                      <div className="flex-1">

                        <h4 className="font-semibold text-[#101B3B]">
                          {skillName}
                        </h4>

                        {description && (
                          <p className="mt-1 text-sm leading-6 text-slate-500">
                            {description}
                          </p>
                        )}

                      </div>

                    </div>
                  )
                })

              ) : (

                <p className="rounded-xl border border-[#19B6C9]/20 bg-[#19B6C9]/10 p-4 text-sm font-medium text-[#128B9A]">
                  Great progress! No major skill gaps were identified.
                </p>

              )}

            </div>

          </div>


          {/* AI Learning Roadmap */}
          {analysis.roadmap?.length > 0 && (

            <div className="relative overflow-hidden rounded-2xl bg-[#101B3B] p-6 text-white md:p-8">

              <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border border-white/10" />

              <div className="relative z-10">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#19B6C9]">
                  <Route size={23} />
                </div>

                <p className="mt-5 text-xs font-bold uppercase tracking-[1.5px] text-[#19B6C9]">
                  Recommended Learning Path
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  Your Personalized Roadmap
                </h3>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
                  Follow these AI-generated learning steps to develop
                  the skills required for your target career.
                </p>

                <div className="mt-6 space-y-3">

                  {analysis.roadmap.map((step, index) => (

                    <div
                      key={index}
                      className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/10 p-4"
                    >

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#19B6C9] text-sm font-bold text-[#101B3B]">
                        {index + 1}
                      </span>

                      <div className="flex-1">

                        <h4 className="font-semibold">
                          {step.title || step.skill || `Step ${index + 1}`}
                        </h4>

                        {step.description && (
                          <p className="mt-1 text-sm leading-6 text-slate-300">
                            {step.description}
                          </p>
                        )}

                        {step.duration && (
                          <p className="mt-2 text-xs font-semibold text-[#19B6C9]">
                            Duration: {step.duration}
                          </p>
                        )}

                        {step.resources?.length > 0 && (

                          <div className="mt-3 flex flex-wrap gap-2">

                            {step.resources.map((resource, resourceIndex) => (

                              <a
                                key={resourceIndex}
                                href={resource.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-md bg-white/10 px-3 py-2 text-xs font-medium text-white transition hover:bg-white/20"
                              >
                                {resource.title || 'Learning Resource'}
                                <ExternalLink size={12} />
                              </a>

                            ))}

                          </div>

                        )}

                      </div>

                    </div>

                  ))}

                </div>

              </div>

            </div>

          )}


          {/* Additional AI Suggestions */}
          {analysis.suggestions && (

            <div className="rounded-xl border border-[#E5E9F2] bg-white p-5 md:p-7">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3157D5]/10 text-[#3157D5]">
                  <Lightbulb size={21} />
                </div>

                <div>
                  <h3 className="font-bold text-[#101B3B]">
                    AI Recommendations
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Additional suggestions for your career preparation.
                  </p>
                </div>

              </div>

              <p className="mt-5 whitespace-pre-line text-sm leading-7 text-slate-600">
                {analysis.suggestions}
              </p>

            </div>

          )}


          {/* Disclaimer */}
          <div className="rounded-xl border border-[#E5E9F2] bg-white p-5">

            <div className="flex items-start gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#3157D5]/10 text-[#3157D5]">
                <GraduationCap size={21} />
              </div>

              <div>

                <h3 className="font-semibold text-[#101B3B]">
                  Important Note
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  AI-generated suggestions are intended for educational
                  guidance. Recommendations may need to be verified
                  against current industry requirements and learning resources.
                </p>

              </div>

            </div>

          </div>


          {/* New Analysis */}
          <button
            type="button"
            onClick={handleNewAnalysis}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#E5E9F2] bg-white px-5 py-3.5 text-sm font-semibold text-[#26334D] transition hover:border-[#3157D5]/30 hover:bg-[#F5F7FC]"
          >
            <RotateCcw size={17} />
            Start New Analysis
          </button>

        </section>

      )}

    </div>
  )
}

export default SkillGap