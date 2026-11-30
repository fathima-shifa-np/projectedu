import { Link } from 'react-router-dom'
import {
  Brain,
  Calculator,
  MessageCircle,
  Lightbulb,
  Target,
  ArrowRight,
  ClipboardList,
  UserRoundCheck,
  Compass,
  Sparkles,
} from 'lucide-react'

function Aptitude() {
  const categories = [
    {
      icon: Brain,
      title: 'Analytical & Logical Thinking',
      questions: 6,
      description:
        'Evaluate your logical reasoning, analytical thinking and problem-solving abilities.',
    },
    {
      icon: Calculator,
      title: 'Numerical & Data Skills',
      questions: 6,
      description:
        'Understand your interest in numbers, calculations and data analysis.',
    },
    {
      icon: MessageCircle,
      title: 'Language & Communication',
      questions: 6,
      description:
        'Explore your language skills, communication preferences and interest in expressing ideas.',
    },
    {
      icon: Lightbulb,
      title: 'Creativity & Problem Solving',
      questions: 6,
      description:
        'Discover your creativity, innovative thinking and approach to solving challenges.',
    },
    {
      icon: Target,
      title: 'Interests & Work Preferences',
      questions: 6,
      description:
        'Identify your personal interests, preferred activities and working style.',
    },
  ]

  const steps = [
    {
      number: '01',
      icon: ClipboardList,
      title: 'Answer Questions',
      description:
        'Complete 30 questions covering five assessment areas.',
    },
    {
      number: '02',
      icon: UserRoundCheck,
      title: 'Discover Your Profile',
      description:
        'Explore your responses, strengths and interests.',
    },
    {
      number: '03',
      icon: Compass,
      title: 'Explore Your Direction',
      description:
        'Use your insights to explore suitable academic paths.',
    },
  ]

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-[#101B3B] px-6 py-8 text-white md:px-9 md:py-10">

        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />

        <div className="absolute -right-4 -top-12 h-48 w-48 rounded-full border border-white/10" />

        <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">

              <Sparkles size={15} className="text-[#19B6C9]" />

              <span className="text-xs font-semibold tracking-wide text-slate-200">
                APTITUDE ASSESSMENT
              </span>

            </div>

            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              Discover Your Potential.
              <span className="block text-[#19B6C9]">
                Find Your Direction.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 md:text-base">
              Understand your abilities, interests and thinking patterns
              through our student-friendly aptitude assessment.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              <Link
                to="/aptitude-test"
                className="inline-flex items-center gap-2 rounded-lg bg-[#3157D5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2648BD]"
              >
                Start Assessment
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/colleges"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore Colleges
              </Link>

            </div>

          </div>

          {/* Assessment Statistics */}
          <div className="grid grid-cols-3 gap-3 lg:min-w-[300px]">

            <div className="rounded-xl border border-white/10 bg-white/10 p-4 text-center">

              <p className="text-2xl font-bold">
                30
              </p>

              <p className="mt-1 text-[11px] text-slate-300">
                Questions
              </p>

            </div>

            <div className="rounded-xl border border-white/10 bg-white/10 p-4 text-center">

              <p className="text-2xl font-bold">
                5
              </p>

              <p className="mt-1 text-[11px] text-slate-300">
                Assessment Areas
              </p>

            </div>

            <div className="rounded-xl border border-white/10 bg-white/10 p-4 text-center">

              <p className="text-2xl font-bold">
                1
              </p>

              <p className="mt-1 text-[11px] text-slate-300">
                Personal Profile
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* Introduction */}
      <section className="rounded-xl border border-[#E5E9F2] bg-white p-5 md:p-7">

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3157D5]/10 text-[#3157D5]">
            <Brain size={21} />
          </div>

          <div>

            <p className="text-xs font-bold uppercase tracking-wider text-[#3157D5]">
              Know Yourself Better
            </p>

            <h2 className="mt-1 text-lg font-bold text-[#101B3B]">
              More Than Just a Test
            </h2>

          </div>

        </div>

        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-500">
          Every student has unique strengths and interests. This assessment
          helps you understand different aspects of your abilities and
          explore possible academic directions.
        </p>

      </section>


      {/* Assessment Categories */}
      <section id="assessment-details">

        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

          <div>

            <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#3157D5]">
              Assessment Structure
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#101B3B]">
              Explore the Five Areas
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Understand what each assessment area explores.
            </p>

          </div>

          <div className="w-fit rounded-lg border border-[#3157D5]/15 bg-[#3157D5]/5 px-4 py-2.5">

            <p className="text-sm font-semibold text-[#3157D5]">
              30 Questions
            </p>

          </div>

        </div>


        {/* Category Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

          {categories.map((category) => {

            const Icon = category.icon

            return (
              <div
                key={category.title}
                className="group flex flex-col rounded-xl border border-[#E5E9F2] bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-[#3157D5]/30 hover:shadow-lg hover:shadow-[#101B3B]/5"
              >

                {/* Card Header */}
                <div className="flex items-center justify-between">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3157D5]/10 text-[#3157D5]">
                    <Icon size={23} />
                  </div>

                  <span className="rounded-full border border-[#19B6C9]/20 bg-[#19B6C9]/10 px-3 py-1 text-[10px] font-semibold text-[#128B9A]">
                    {category.questions} Questions
                  </span>

                </div>


                {/* Category Information */}
                <div className="mt-5 flex-1">

                  <h3 className="text-base font-bold leading-snug text-[#101B3B] transition group-hover:text-[#3157D5]">
                    {category.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-500">
                    {category.description}
                  </p>

                </div>

              </div>
            )
          })}

        </div>

      </section>


      {/* How It Works */}
      <section className="rounded-xl border border-[#E5E9F2] bg-white p-5 md:p-7">

        <div className="mb-7">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3157D5]/10 text-[#3157D5]">
              <ClipboardList size={21} />
            </div>

            <div>

              <p className="text-xs font-bold uppercase tracking-wider text-[#3157D5]">
                Your Assessment Journey
              </p>

              <h2 className="mt-1 text-xl font-bold text-[#101B3B]">
                How It Works
              </h2>

            </div>

          </div>

          <p className="mt-3 text-sm text-slate-500">
            Three simple steps towards understanding yourself.
          </p>

        </div>


        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

          {steps.map((step) => {

            const Icon = step.icon

            return (
              <div
                key={step.number}
                className="flex gap-4"
              >

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#3157D5]/10 text-[#3157D5]">
                  <Icon size={22} />
                </div>

                <div>

                  <span className="text-xs font-semibold text-[#19B6C9]">
                    STEP {step.number}
                  </span>

                  <h3 className="mt-1 font-bold text-[#101B3B]">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {step.description}
                  </p>

                </div>

              </div>
            )
          })}

        </div>

      </section>


      {/* Bottom CTA */}
      <section className="flex flex-col justify-between gap-5 rounded-xl border border-[#E5E9F2] bg-white p-6 md:flex-row md:items-center md:p-7">

        <div>

          <p className="text-xs font-bold uppercase tracking-wider text-[#3157D5]">
            Take the First Step
          </p>

          <h2 className="mt-2 text-xl font-bold text-[#101B3B]">
            Ready to Discover Your Potential?
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Take the assessment and explore your strengths and interests.
          </p>

        </div>

        <Link
          to="/aptitude-test"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#3157D5] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2648BD]"
        >
          Start Assessment
          <ArrowRight size={16} />
        </Link>

      </section>

    </div>
  )
}

export default Aptitude