import Link from 'next/link'

const serviceGroups = [
  {
    title: 'Writing Services',
    icon: '/icons/writing.mp4',
    items: [
      'Essay writing',
      'Research paper writing',
      'Case study writing',
      'Coursework writing',
      'Lab report writing',
      'Reflective writing',
      'Critical analysis writing',
      'Literature review writing',
      'Business report writing',
      'Technical writing',
    ],
  },
  {
    title: 'Editing and Quality Services',
    icon: '/icons/edting.mp4',
    items: [
      'Proofreading and grammar correction',
      'Academic editing and line editing',
      'Citation correction (APA, MLA, Harvard, Chicago)',
      'Plagiarism reduction support',
      'Formatting and structure correction',
      'Argument clarity enhancement',
      'Flow and coherence polishing',
      'Abstract and conclusion refinement',
      'Paraphrasing support',
      'Final submission audit',
    ],
  },
  {
    title: 'Research and Data Services',
    icon: '/icons/analysis.mp4',
    items: [
      'Topic selection guidance',
      'Research proposal development',
      'Methodology design support',
      'Survey and questionnaire drafting',
      'Data interpretation support',
      'Annotated bibliography creation',
      'Source validation and evidence mapping',
      'Statistical report structuring',
      'Dissertation chapter support',
      'Reference list preparation',
    ],
  },
  {
    title: 'Student and Writer Workflow Support',
    icon: '/icons/support.mp4',
    items: [
      'Deadline planning assistance',
      'Assignment breakdown into milestones',
      'Order progress tracking support',
      'Revision request guidance',
      'Writer-student chat coordination',
      'Urgent order handling guidance',
      'Quality review checklists',
      'Submission readiness checks',
      'Support for extension requests',
      'Post-delivery feedback handling',
    ],
  },
]

const specializedIconMeanings = [
  {
    title: 'Analysis',
    icon: '/icons/analysis.mp4',
    text: 'Used for critical evaluation tasks like argument depth checks, source comparison, and evidence weighting.',
  },
  {
    title: 'Taking Notes',
    icon: '/icons/taking notes.mp4',
    text: 'Used for structured note synthesis before drafting papers, especially for literature-heavy assignments.',
  },
  {
    title: 'Writing',
    icon: '/icons/writing.mp4',
    text: 'Used where original content drafting is needed, from essay introductions to full-length discussions.',
  },
  {
    title: 'Papers',
    icon: '/icons/papers.mp4',
    text: 'Used for full paper development workflows, including thesis alignment, sections, and references.',
  },
  {
    title: 'Proofread',
    icon: '/icons/proofread.mp4',
    text: 'Used in final quality control for grammar, punctuation, readability, and submission confidence.',
  },
  {
    title: 'Reports',
    icon: '/icons/reports.mp4',
    text: 'Used for formal report structure support in technical, business, and scientific documentation.',
  },
  {
    title: 'Edting',
    icon: '/icons/edting.mp4',
    text: 'Used for tightening sentence quality, tone, logic transitions, and consistency in academic style.',
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-brandDark">
      <main className="mx-auto w-full max-w-6xl px-6 py-12 sm:px-8">
        <div className="reveal-up reveal-delay-1 flex items-center justify-between gap-4">
          <h1 className="text-[36px] font-bold text-brand">All Services</h1>
          <Link href="/" className="rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-brandSoft">Back Home</Link>
        </div>

        <p className="reveal-up reveal-delay-2 mt-4 max-w-3xl text-sm leading-7 text-slate-600">
          StudyAce offers end-to-end academic support, from planning and research to writing, editing, and final quality checks.
          Every service is designed to help students submit stronger work and help writers deliver precise, well-structured outcomes.
        </p>

        <div className="reveal-up reveal-delay-3 mt-8 grid gap-5">
          {serviceGroups.map((group) => (
            <section key={group.title} className="rounded-3xl border border-brand/10 bg-white p-6">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 overflow-hidden rounded-lg bg-brandSoft">
                  <video loop muted autoPlay playsInline className="h-full w-full object-cover" src={group.icon} />
                </div>
                <h2 className="text-2xl font-bold text-brandDark">{group.title}</h2>
              </div>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-xl bg-brandSoft/50 px-4 py-3 text-sm text-slate-700">{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <section className="reveal-up reveal-delay-4 mt-8 rounded-3xl border border-brand/10 bg-white p-6">
          <h2 className="text-2xl font-bold text-brandDark">Specialized Icon Meanings in Our Service Workflow</h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">
            These icons represent the deeper service stages used by our writers and quality team for assignment planning, drafting,
            review, and final delivery.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {specializedIconMeanings.map((item) => (
              <div key={item.title} className="rounded-2xl bg-brandSoft/50 p-4">
                <div className="mb-3 h-10 w-10 overflow-hidden rounded-lg bg-white">
                  <video loop muted autoPlay playsInline className="h-full w-full object-cover" src={item.icon} />
                </div>
                <p className="font-semibold text-brandDark">{item.title}</p>
                <p className="mt-2 text-sm text-slate-700">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
