import { Link } from 'react-router-dom'

function About() {
  const features = [
    {
      icon: '🎓',
      title: 'College Finder',
      description:
        'Discover colleges across Kerala, explore courses, universities and college details to find suitable higher education opportunities.',
    },
    {
      icon: '🧠',
      title: 'Aptitude Assessment',
      description:
        'Explore your interests, thinking abilities and preferences to understand possible academic pathways.',
    },
    {
      icon: '🚀',
      title: 'AI Skill Gap Analyzer',
      description:
        'Identify the skills needed for your target career and discover personalized learning recommendations.',
    },
  ]

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 via-blue-900 to-blue-700 px-5 py-20 text-white">

        <div className="mx-auto max-w-6xl">

          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-300">
            About EduNavigator
          </p>

          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Find Your Direction.
            <span className="block text-cyan-300">
              Shape Your Future.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100">
            EduNavigator is a student guidance platform that brings
            college exploration, self-assessment and career-oriented
            skill guidance together in one place.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <Link
              to="/signup"
              className="rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-900 transition hover:bg-cyan-300"
            >
              Get Started →
            </Link>

            <Link
              to="/login"
              className="rounded-xl border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Student Login
            </Link>

          </div>

        </div>
      </section>


      {/* About Introduction */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">

        <div>

          <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
            Who We Are
          </p>

          <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-900">
            Making Educational Decisions Easier
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-600">
            Choosing the right college and course is an important
            decision in every student's life. However, information
            about colleges, courses and career opportunities is
            often scattered across different sources.
          </p>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            EduNavigator aims to simplify this process by bringing
            useful educational information and student guidance
            tools together on a single platform.
          </p>

        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-3xl">
            🎯
          </div>

          <h3 className="mt-6 text-xl font-bold text-slate-900">
            Our Mission
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            To help students explore higher education opportunities,
            understand their interests and prepare for future careers
            through accessible information and guidance.
          </p>

        </div>

      </section>


      {/* Features Section */}
      <section className="bg-white px-5 py-16">

        <div className="mx-auto max-w-6xl">

          <div className="mb-10 text-center">

            <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
              Our Platform
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              What EduNavigator Offers
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500">
              Explore the tools designed to support your educational
              journey and career preparation.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

            {features.map((feature) => (

              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >

                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-3xl">
                  {feature.icon}
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* Vision Section */}
      <section className="mx-auto max-w-6xl px-5 py-16">

        <div className="rounded-2xl bg-gradient-to-r from-blue-50 to-cyan-50 px-6 py-12 text-center sm:px-12">

          <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
            Our Vision
          </p>

          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold leading-tight text-slate-900">
            Every Student Deserves a Clearer Path to Their Future.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600">
            We envision a platform where students can discover
            educational opportunities, understand their interests
            and make informed decisions about their future.
          </p>

          <Link
            to="/signup"
            className="mt-8 inline-flex rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Start Your Journey →
          </Link>

        </div>

      </section>

    </main>
  )
}

export default About