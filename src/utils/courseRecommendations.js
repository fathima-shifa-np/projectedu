
import { aptitudeQuestions } from '../data/aptitudeQuestions'

const courseProfiles = [
  // Computer Science
  {
    name: 'BCA',
    coreTags: ['technology', 'analytical'],
    supportingTags: ['quantitative', 'innovation'],
  },
  {
    name: 'BSc Computer Science',
    coreTags: ['technology', 'mathematics'],
    supportingTags: ['analytical', 'research'],
  },
  {
    name: 'BSc Information Technology',
    coreTags: ['technology', 'innovation'],
    supportingTags: ['analytical', 'communication'],
  },
  {
    name: 'BSc Data Science',
    coreTags: ['technology', 'quantitative'],
    supportingTags: ['mathematics', 'research'],
  },

  // Commerce
  {
    name: 'BCom',
    coreTags: ['commerce', 'finance'],
    supportingTags: ['quantitative', 'economics'],
  },
  {
    name: 'BCom Finance',
    coreTags: ['finance', 'commerce'],
    supportingTags: ['quantitative', 'economics'],
  },
  {
    name: 'BCom Computer Applications',
    coreTags: ['commerce', 'technology'],
    supportingTags: ['quantitative', 'analytical'],
  },

  // Management
  {
    name: 'BBA',
    coreTags: ['business', 'management'],
    supportingTags: ['communication', 'marketing'],
  },
  {
    name: 'BBA Marketing',
    coreTags: ['business', 'marketing'],
    supportingTags: ['creative', 'communication'],
  },
  {
    name: 'BBA Finance',
    coreTags: ['business', 'finance'],
    supportingTags: ['quantitative', 'management'],
  },
  {
    name: 'BBA Logistics',
    coreTags: ['business', 'management'],
    supportingTags: ['analytical', 'communication'],
  },

  // Mathematics
  {
    name: 'BSc Mathematics',
    coreTags: ['mathematics', 'quantitative'],
    supportingTags: ['analytical', 'research'],
  },
  {
    name: 'BSc Statistics',
    coreTags: ['quantitative', 'mathematics'],
    supportingTags: ['research', 'analytical'],
  },

  // Arts and Humanities
  {
    name: 'BA English',
    coreTags: ['humanities', 'communication'],
    supportingTags: ['creative', 'journalism'],
  },
  {
    name: 'BA Economics',
    coreTags: ['economics', 'quantitative'],
    supportingTags: ['analytical', 'commerce'],
  },
  {
    name: 'BA Sociology',
    coreTags: ['social', 'humanities'],
    supportingTags: ['research', 'communication'],
  },

  // Psychology and Social Work
  {
    name: 'BA Psychology',
    coreTags: ['psychology', 'social'],
    supportingTags: ['research', 'communication'],
  },
  {
    name: 'Bachelor of Social Work',
    coreTags: ['social', 'psychology'],
    supportingTags: ['healthcare', 'communication'],
  },

  // Media
  {
    name: 'BA Journalism and Mass Communication',
    coreTags: ['journalism', 'communication'],
    supportingTags: ['media', 'creative'],
  },
  {
    name: 'BSc Multimedia',
    coreTags: ['media', 'design'],
    supportingTags: ['creative', 'technology'],
  },

  // Science
  {
    name: 'BSc Physics',
    coreTags: ['science', 'mathematics'],
    supportingTags: ['analytical', 'research'],
  },
  {
    name: 'BSc Chemistry',
    coreTags: ['science', 'research'],
    supportingTags: ['analytical', 'mathematics'],
  },
  {
    name: 'BSc Biological Sciences',
    coreTags: ['science', 'healthcare'],
    supportingTags: ['research', 'social'],
  },

  // Design
  {
    name: 'Bachelor of Design',
    coreTags: ['design', 'creative'],
    supportingTags: ['media', 'innovation'],
  },
]
const tagLabels = {
  technology: 'Technology',
  analytical: 'Analytical Thinking',
  social: 'Social Interests',
  communication: 'Communication',
  design: 'Design',
  creative: 'Creativity',
  management: 'Management',
  business: 'Business',
  research: 'Research',
  science: 'Science',
  mathematics: 'Mathematics',
  psychology: 'Psychology',
  humanities: 'Humanities',
  quantitative: 'Numerical & Data Skills',
  finance: 'Finance',
  commerce: 'Commerce',
  economics: 'Economics',
  education: 'Education',
  journalism: 'Journalism',
  marketing: 'Marketing',
  media: 'Media',
  healthcare: 'Healthcare',
  innovation: 'Innovation',
}

const courseCategories = {
  BCA: 'Computer Science',
  'BSc Computer Science': 'Computer Science',
  'BSc Information Technology': 'Computer Science',
  'BSc Data Science': 'Computer Science',

  BCom: 'Commerce',
  'BCom Finance': 'Commerce',
  'BCom Computer Applications': 'Commerce',

  BBA: 'Management',
  'BBA Marketing': 'Management',
  'BBA Finance': 'Management',
  'BBA Logistics': 'Management',

  'BSc Mathematics': 'Mathematics',
  'BSc Statistics': 'Mathematics',

  'BA English': 'Arts',
  'BA Economics': 'Arts',
  'BA Sociology': 'Social Sciences',
  'BA Psychology': 'Social Sciences',
  'Bachelor of Social Work': 'Social Sciences',

  'BA Journalism and Mass Communication': 'Media',
  'BSc Multimedia': 'Media',

  'BSc Physics': 'Natural Science',
  'BSc Chemistry': 'Natural Science',
  'BSc Biological Sciences': 'Natural Science',

  'Bachelor of Design': 'Design',
}


export function getCourseRecommendations(answers) {
  const tagScores = {}

  aptitudeQuestions.forEach((question) => {
    const selectedIndex = answers[question.id]

    if (selectedIndex === undefined) return

    const selectedOption = question.options[selectedIndex]

    if (!selectedOption) return

    selectedOption.tags.forEach((tag) => {
      tagScores[tag] = (tagScores[tag] || 0) + 1
    })
  })

  const topInterests = Object.entries(tagScores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([tag, score]) => ({
      name: tagLabels[tag] || tag,
      score,
    }))

  // Calculate course scores
  const rankedCourses = courseProfiles
    .map((course) => {
      const coreScore = course.coreTags.reduce(
        (total, tag) => total + (tagScores[tag] || 0),
        0
      )

      const supportingScore = course.supportingTags.reduce(
        (total, tag) => total + (tagScores[tag] || 0),
        0
      )

      const score = coreScore * 2 + supportingScore

      const matchedTags = [
        ...course.coreTags,
        ...course.supportingTags,
      ]
        .filter((tag) => tagScores[tag] > 0)
        .sort((a, b) => tagScores[b] - tagScores[a])

      return {
        name: course.name,
        category: courseCategories[course.name],
        score,
        reasons: matchedTags
          .slice(0, 3)
          .map((tag) => tagLabels[tag] || tag),
      }
    })
    .filter((course) => course.score > 0)
    .sort((a, b) => b.score - a.score)

  // Apply course diversity rule
  const recommendations = []
  const categoryCounts = {}

  for (const course of rankedCourses) {
    const category = course.category

    if ((categoryCounts[category] || 0) >= 2) {
      continue
    }

    recommendations.push(course)

    categoryCounts[category] =
      (categoryCounts[category] || 0) + 1

    if (recommendations.length === 5) {
      break
    }
  }

  return {
    topInterests,
    recommendations,
  }
}