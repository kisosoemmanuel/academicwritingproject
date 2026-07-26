import Link from 'next/link'

const subjects = [
  {
    name: 'Nursing',
    topics: [
      'Health assessment and care planning',
      'Patient safety and risk management',
      'Pharmacology principles',
      'Mental health nursing',
      'Community and public health nursing',
      'Evidence-based nursing practice',
    ],
  },
  {
    name: 'Business Management',
    topics: [
      'Strategic management',
      'Organizational behavior',
      'Operations and supply chain',
      'Human resource management',
      'Corporate governance',
      'Leadership and change',
    ],
  },
  {
    name: 'Computer Science',
    topics: [
      'Data structures and algorithms',
      'Database systems and SQL',
      'Software engineering',
      'Computer networks',
      'Operating systems',
      'Machine learning fundamentals',
    ],
  },
  {
    name: 'Law',
    topics: [
      'Contract law',
      'Criminal law',
      'Constitutional law',
      'Tort law',
      'International law',
      'Legal research and writing',
    ],
  },
  {
    name: 'Mechanical Engineering',
    topics: [
      'Thermodynamics',
      'Fluid mechanics',
      'Material science',
      'Machine design',
      'Heat transfer',
      'Manufacturing systems',
    ],
  },
  {
    name: 'Psychology',
    topics: [
      'Cognitive psychology',
      'Developmental psychology',
      'Abnormal psychology',
      'Social psychology',
      'Research methods and statistics',
      'Clinical intervention models',
    ],
  },
  {
    name: 'Economics',
    topics: [
      'Microeconomics',
      'Macroeconomics',
      'Econometrics',
      'Development economics',
      'Labor economics',
      'International trade',
    ],
  },
  {
    name: 'Accounting and Finance',
    topics: [
      'Financial accounting',
      'Management accounting',
      'Corporate finance',
      'Investment analysis',
      'Auditing standards',
      'Taxation principles',
    ],
  },
  {
    name: 'Data Science and Analytics',
    topics: [
      'Data cleaning and preprocessing',
      'Exploratory data analysis',
      'Predictive modeling',
      'Business analytics dashboards',
      'A/B testing and experimentation',
      'Statistical inference',
    ],
  },
  {
    name: 'Education',
    topics: [
      'Curriculum design',
      'Assessment and evaluation',
      'Inclusive education',
      'Learning theories',
      'Classroom management',
      'Educational policy and leadership',
    ],
  },
  {
    name: 'Public Health',
    topics: [
      'Epidemiology',
      'Health promotion',
      'Biostatistics',
      'Global health systems',
      'Environmental health',
      'Public health policy',
    ],
  },
  {
    name: 'Marketing and Communications',
    topics: [
      'Consumer behavior',
      'Digital marketing strategy',
      'Brand management',
      'Marketing analytics',
      'Integrated communication',
      'Market research',
    ],
  },
  {
    name: 'Project Management',
    topics: [
      'Project scope and planning',
      'Risk and stakeholder management',
      'Agile and Scrum frameworks',
      'Cost and schedule control',
      'Quality management',
      'Project closure and evaluation',
    ],
  },
  {
    name: 'Civil and Structural Engineering',
    topics: [
      'Structural analysis',
      'Soil mechanics',
      'Construction management',
      'Hydraulics and water resources',
      'Transportation engineering',
      'Reinforced concrete design',
    ],
  },
  {
    name: 'Biological and Chemical Sciences',
    topics: [
      'Cell and molecular biology',
      'Organic chemistry',
      'Biochemistry',
      'Microbiology',
      'Analytical chemistry',
      'Laboratory methods and reports',
    ],
  },
  {
    name: 'Social Sciences and Humanities',
    topics: [
      'Sociology theory',
      'Political science',
      'History and historiography',
      'Philosophy and ethics',
      'Cultural studies',
      'Qualitative research approaches',
    ],
  },
]

export default function SubjectsPage() {
  return (
    <div className="min-h-screen bg-white text-brandDark">
      <main className="mx-auto w-full max-w-6xl px-6 py-12 sm:px-8">
        <div className="reveal-up reveal-delay-1 flex items-center justify-between gap-4">
          <h1 className="text-[36px] font-bold text-brand">All Subjects</h1>
          <Link href="/" className="rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-brandSoft">Back Home</Link>
        </div>

        <p className="reveal-up reveal-delay-2 mt-4 max-w-4xl text-sm leading-7 text-slate-600">
          StudyAce covers a wide academic range for coursework, essays, reports, projects, dissertations, and revisions.
          Expand each subject below to explore core topics and subtopics we support across undergraduate and postgraduate levels.
        </p>

        <div className="reveal-up reveal-delay-3 mt-8 grid gap-4">
          {subjects.map((subject) => (
            <details key={subject.name} className="rounded-2xl border border-brand/20 bg-white p-5">
              <summary className="cursor-pointer list-none text-lg font-semibold text-brandDark">
                <div className="flex items-center justify-between">
                  <span>{subject.name}</span>
                  <span className="text-sm text-brand">View Topics</span>
                </div>
              </summary>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {subject.topics.map((topic) => (
                  <li key={topic} className="rounded-lg bg-brandSoft/60 px-3 py-2 text-sm text-slate-700">
                    {topic}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </main>
    </div>
  )
}
