import Link from 'next/link'

const quickLinks = [
  { label: 'Services', href: '/services' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'All Subjects', href: '/subjects' },
  { label: 'All Reviews', href: '/reviews' },
  { label: 'Writer Join', href: '/auth/writer/signup' },
  { label: 'Student Join', href: '/auth/student/signup' },
]

const subjects = [
  'Nursing',
  'Business Management',
  'Computer Science',
  'Law',
  'Mechanical Engineering',
  'Psychology',
  'Economics',
  'Accounting',
  'Data Science',
  'Education',
  'Public Health',
  'Marketing',
]

const reviews = [
  { name: 'Ariana M.', role: 'Nursing Student', text: 'Excellent quality and very clear referencing.', pfp: 'https://i.pravatar.cc/80?img=11' },
  { name: 'Kofi A.', role: 'Writer', text: 'The dashboard keeps tasks organized and smooth.', pfp: 'https://i.pravatar.cc/80?img=12' },
  { name: 'Maya J.', role: 'Business Student', text: 'Delivery was early and exactly what I requested.', pfp: 'https://i.pravatar.cc/80?img=13' },
  { name: 'Liam O.', role: 'Law Student', text: 'Communication was fast and revisions were simple.', pfp: 'https://i.pravatar.cc/80?img=14' },
  { name: 'Sara K.', role: 'Psychology Student', text: 'Really reliable when deadlines are tight.', pfp: 'https://i.pravatar.cc/80?img=15' },
  { name: 'Daniel R.', role: 'Writer', text: 'Consistent flow of assignments and clear briefs.', pfp: 'https://i.pravatar.cc/80?img=16' },
  { name: 'Fatima N.', role: 'Public Health Student', text: 'Great structure and proper citation style.', pfp: 'https://i.pravatar.cc/80?img=17' },
  { name: 'Ethan P.', role: 'Engineering Student', text: 'Very detailed work and always on-time delivery.', pfp: 'https://i.pravatar.cc/80?img=18' },
  { name: 'Chloe B.', role: 'Economics Student', text: 'I like the chat and tracking experience a lot.', pfp: 'https://i.pravatar.cc/80?img=19' },
  { name: 'Noah T.', role: 'Writer', text: 'Support is responsive and payouts are reliable.', pfp: 'https://i.pravatar.cc/80?img=20' },
]

const iconMeaningCards = [
  {
    title: 'Writer Thinking',
    text: 'The writer icon represents strong critical thinking and problem-solving for complex tasks.',
    src: '/icons/writer.mp4',
  },
  {
    title: 'Student Focus',
    text: 'The student icon represents clear assignment briefs, deadlines, and accountability.',
    src: '/icons/student.mp4',
  },
  {
    title: 'Service Quality',
    text: 'The service icon represents a complete academic workflow from order to final delivery.',
    src: '/icons/service.mp4',
  },
  {
    title: 'Live Support',
    text: 'The contact icon represents fast communication between students, writers, and support.',
    src: '/icons/support.mp4',
  },
]

const servicePreview = [
  { title: 'Essay Writing', text: 'Custom essays for undergraduate and postgraduate level.', icon: '/icons/writing.mp4' },
  { title: 'Research Papers', text: 'Evidence-backed research with citation support.', icon: '/icons/papers.mp4' },
  { title: 'Dissertation Help', text: 'Chapter guidance, editing, and full-structure support.', icon: '/icons/analysis.mp4' },
  { title: 'Proofreading', text: 'Grammar, clarity, and final polishing before submission.', icon: '/icons/proofread.mp4' },
  { title: 'Case Study Analysis', text: 'Business, law, nursing, and management case solutions.', icon: '/icons/taking notes.mp4' },
  { title: 'Technical Reports', text: 'Engineering and IT report writing with clear formatting.', icon: '/icons/reports.mp4' },
]

const menuItem = (label, href) => (
  <Link href={href} className="block rounded-xl px-3 py-2 text-sm text-brandDark transition hover:bg-brandSoft hover:text-brand">
    {label}
  </Link>
)

const processCard = (step, title, text) => (
  <div className="rounded-2xl border border-brand/10 bg-white p-5">
    <p className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">{step}</p>
    <p className="mt-3 font-semibold text-brandDark">{title}</p>
    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
  </div>
)

export default function Landing() {
  return (
    <div className="min-h-screen bg-white text-brandDark">
      <header className="sticky top-0 z-40 border-b border-brandDark/30 bg-gradient-to-r from-brandSoft via-brand to-brandDark backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 sm:px-8">
          <Link href="/" className="text-[36px] font-bold tracking-tight text-white">StudyAce</Link>

          <div className="hidden items-center gap-6 md:flex">
            <Link href="/services" className="text-sm font-semibold text-blue-100 transition hover:text-white">Services</Link>
            <Link href="/subjects" className="text-sm font-semibold text-blue-100 transition hover:text-white">Subjects</Link>
            <Link href="/how-it-works" className="text-sm font-semibold text-blue-100 transition hover:text-white">How It Works</Link>
            <Link href="/reviews" className="text-sm font-semibold text-blue-100 transition hover:text-white">All Reviews</Link>
            <div className="group relative">
              <button className="rounded-full border border-white/80 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-brandDark">
                Sign Up
              </button>
              <div className="invisible absolute right-0 top-full mt-2 w-44 rounded-2xl border border-brand/15 bg-white p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
                {menuItem('Student', '/auth/student/signup')}
                {menuItem('Writer', '/auth/writer/signup')}
              </div>
            </div>
            <div className="group relative">
              <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-brandDark transition hover:bg-blue-50">
                Login
              </button>
              <div className="invisible absolute right-0 top-full mt-2 w-44 rounded-2xl border border-brand/15 bg-white p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
                {menuItem('Student', '/auth/student/login')}
                {menuItem('Writer', '/auth/writer/login')}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="reveal-up reveal-delay-1 mx-auto grid w-full max-w-7xl gap-10 px-6 pb-10 pt-14 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand">Trusted by students and writers</p>
            <h1 className="mt-4 max-w-2xl text-[36px] font-bold leading-tight text-brandDark sm:text-[44px]">
              Better academic outcomes with a clean, reliable writing platform.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
              StudyAce streamlines assignment support from upload to delivery. Students get quality work on time,
              and writers get a focused workflow with clear requirements.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/auth/student/signup" className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brandDark">
                Get Started as Student
              </Link>
              <Link href="/auth/writer/signup" className="rounded-full border border-brand px-6 py-3 text-sm font-semibold text-brand transition hover:bg-brandSoft">
                Join as Writer
              </Link>
            </div>
            <div className="mt-8 rounded-2xl border border-brand/10 bg-brandSoft/50 p-4">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 overflow-hidden rounded-lg bg-white">
                  <video loop muted autoPlay playsInline className="h-full w-full object-cover" src="/icons/writer.mp4" />
                </div>
                <p className="text-sm text-slate-700">
                  Writer icon insight: our writers are trained thinkers who break down complex assignments into clear academic arguments.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {iconMeaningCards.map((item) => (
              <div key={item.title} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
                <div className="mb-3 flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl bg-transparent">
                  <video loop muted autoPlay playsInline className="h-12 w-12 object-cover" src={item.src} />
                </div>
                <p className="font-semibold text-brandDark">{item.title}</p>
                <p className="mt-1 text-sm text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="reveal-up reveal-delay-2 bg-[#faf7ff]">
          <div className="mx-auto w-full max-w-7xl px-6 py-12 sm:px-8">
          <div className="rounded-3xl border border-brand/10 bg-white p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand">Our Services</p>
              <Link href="/services" className="text-sm font-semibold text-brand hover:text-brandDark">View All Services</Link>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {servicePreview.map((item) => (
                <div key={item.title} className="rounded-2xl bg-brandSoft p-5">
                  <div className="mb-3 h-10 w-10 overflow-hidden rounded-lg bg-white">
                    <video loop muted autoPlay playsInline className="h-full w-full object-cover" src={item.icon} />
                  </div>
                  <p className="font-semibold text-brandDark">{item.title}</p>
                  <p className="mt-2 text-sm text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
          </div>
        </section>

        <section id="subjects" className="reveal-up reveal-delay-3 mx-auto w-full max-w-7xl bg-white px-6 py-8 sm:px-8">
          <div className="flex items-end justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand">Subjects</p>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => (
              <div key={subject} className="rounded-2xl border border-brand/20 bg-brandSoft p-6 text-center">
                <p className="text-lg font-semibold text-brandDark">{subject}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link href="/subjects" className="inline-flex rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brandDark">
              View All Subjects
            </Link>
          </div>
        </section>

        <section id="how" className="reveal-up reveal-delay-4 bg-[#faf7ff]">
          <div className="mx-auto w-full max-w-7xl px-6 py-12 sm:px-8">
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-3xl border border-brand/10 bg-white p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand">How StudyAce Works</p>
              <h2 className="mt-3 text-3xl font-bold text-brandDark">For Students</h2>
              <div className="mt-4 flex items-center gap-3 rounded-xl bg-brandSoft p-3">
                <div className="h-10 w-10 overflow-hidden rounded-lg bg-white">
                  <video loop muted autoPlay playsInline className="h-full w-full object-cover" src="/icons/student.mp4" />
                </div>
                <p className="text-sm text-slate-700">Student icon means clarity: submit requirements and track every milestone.</p>
              </div>
              <div className="mt-6 space-y-3">
                {processCard(1, 'Post your assignment', 'Upload instructions, files, and any grading rubric in minutes.')}
                {processCard(2, 'Pick deadline and pay', 'Choose turnaround time and confirm secure payment.')}
                {processCard(3, 'Track and chat', 'Message your writer and monitor status updates in real time.')}
                {processCard(4, 'Download and review', 'Get your completed work and request revisions if needed.')}
              </div>
            </div>
            <div className="rounded-3xl border border-brand/10 bg-white p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand">How StudyAce Works</p>
              <h2 className="mt-3 text-3xl font-bold text-brandDark">For Writers</h2>
              <div className="mt-4 flex items-center gap-3 rounded-xl bg-brandSoft p-3">
                <div className="h-10 w-10 overflow-hidden rounded-lg bg-white">
                  <video loop muted autoPlay playsInline className="h-full w-full object-cover" src="/icons/writer.mp4" />
                </div>
                <p className="text-sm text-slate-700">Writer icon means deep thinking: analyze the brief, plan structure, then deliver quality.</p>
              </div>
              <div className="mt-6 space-y-3">
                {processCard(1, 'Complete profile', 'Set your expertise and availability for matching orders.')}
                {processCard(2, 'Accept matching tasks', 'Choose jobs aligned with your subject strengths.')}
                {processCard(3, 'Deliver quality work', 'Submit drafts, final files, and respond to revision requests.')}
                {processCard(4, 'Grow ratings and earnings', 'Build trust with timely submissions and high scores.')}
              </div>
            </div>
          </div>
          </div>
        </section>

        <section id="reviews-preview" className="reveal-up reveal-delay-5 mx-auto w-full max-w-7xl bg-white px-6 py-10 sm:px-8">
          <div className="flex items-end justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand">Student and Writer Reviews</p>
            <Link href="/reviews" className="text-sm font-semibold text-brand hover:text-brandDark">View All Reviews</Link>
          </div>
          <div className="mt-6 overflow-hidden rounded-2xl border border-brand/10 bg-white p-4">
            <div className="flex w-max animate-[slideReviews_42s_linear_infinite] gap-4">
              {[...reviews, ...reviews].map((item, idx) => (
                <div key={`${item.name}-${idx}`} className="w-[280px] flex-shrink-0 rounded-2xl border border-brand/10 p-4">
                  <div className="flex items-center gap-3">
                    <img src={item.pfp} alt={`${item.name} profile`} className="h-11 w-11 rounded-full object-cover" />
                    <div>
                      <p className="text-sm font-semibold text-brandDark">{item.name}</p>
                      <p className="text-xs text-slate-500">{item.role}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-slate-600">"{item.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-brandDark/30 bg-gradient-to-r from-brandSoft via-brand to-brandDark">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-12 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-lg font-bold text-white">StudyAce</p>
            <p className="mt-3 text-sm text-blue-50">
              StudyAce is built for students who need dependable academic support and for writers who deliver thoughtful,
              high-quality work across multiple subjects.
            </p>
            <p className="mt-3 text-sm text-blue-50">
              From brief upload to final download, we make the workflow structured, transparent, and deadline-focused.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white">Quick Links</p>
            <div className="mt-3 grid gap-2">
              {quickLinks.map((item) => (
                <Link key={item.label} href={item.href} className="text-sm text-blue-50 transition hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white">Why Choose StudyAce</p>
            <ul className="mt-3 space-y-2 text-sm text-blue-50">
              <li>Verified writers with strong critical thinking</li>
              <li>Progress tracking and real-time order chat</li>
              <li>Revision support with clear quality checks</li>
              <li>Wide subject coverage with topic depth</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white">Support</p>
            <p className="mt-3 text-sm text-blue-50">Email: support@studyace.com</p>
            <p className="mt-1 text-sm text-blue-50">Phone: +1 800 123 4567</p>
            <p className="mt-3 text-sm text-blue-50">
              Need help with order placement, subjects, or revisions? Our team is available to guide you quickly.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
