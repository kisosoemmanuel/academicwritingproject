import Link from 'next/link'

const studentFlow = [
  'Create a student account and verify your details.',
  'Upload assignment instructions, files, grading rubric, and preferred style.',
  'Choose deadline, academic level, and service type.',
  'Complete secure payment and submit order.',
  'Track progress with live updates and direct writer chat.',
  'Receive draft/final delivery, request revisions if needed, and download completed work.',
]

const writerFlow = [
  'Create a writer account and complete expertise profile.',
  'Set subject strengths, availability, and preferred workload.',
  'Accept suitable orders based on deadline and topic fit.',
  'Analyze instructions deeply and ask clarifying questions.',
  'Deliver high-quality drafts/finals and revise where required.',
  'Receive ratings and build profile credibility for more opportunities.',
]

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-white text-brandDark">
      <main className="mx-auto w-full max-w-6xl px-6 py-12 sm:px-8">
        <div className="reveal-up reveal-delay-1 flex items-center justify-between gap-4">
          <h1 className="text-[36px] font-bold text-brand">How StudyAce Works</h1>
          <Link href="/" className="rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-brandSoft">Back Home</Link>
        </div>

        <p className="reveal-up reveal-delay-2 mt-4 max-w-3xl text-sm leading-7 text-slate-600">
          StudyAce connects students who need high-quality academic help with writers who have strong subject mastery and critical thinking.
          The process is transparent from order creation to final submission.
        </p>

        <div className="reveal-up reveal-delay-3 mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-3xl border border-brand/10 bg-white p-7">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 overflow-hidden rounded-lg bg-brandSoft">
                <video loop muted autoPlay playsInline className="h-full w-full object-cover" src="/icons/student.mp4" />
              </div>
              <h2 className="text-2xl font-bold text-brandDark">For Students</h2>
            </div>
            <ol className="mt-5 space-y-3">
              {studentFlow.map((step, idx) => (
                <li key={step} className="rounded-xl bg-brandSoft/50 px-4 py-3 text-sm text-slate-700">
                  <span className="mr-2 font-semibold text-brand">{idx + 1}.</span>{step}
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-3xl border border-brand/10 bg-white p-7">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 overflow-hidden rounded-lg bg-brandSoft">
                <video loop muted autoPlay playsInline className="h-full w-full object-cover" src="/icons/writer.mp4" />
              </div>
              <h2 className="text-2xl font-bold text-brandDark">For Writers</h2>
            </div>
            <p className="mt-4 text-sm text-slate-700">
              The writer icon reflects analytical strength. Writers on StudyAce are expected to think critically, structure ideas logically,
              and deliver academically sound work.
            </p>
            <ol className="mt-4 space-y-3">
              {writerFlow.map((step, idx) => (
                <li key={step} className="rounded-xl bg-brandSoft/50 px-4 py-3 text-sm text-slate-700">
                  <span className="mr-2 font-semibold text-brand">{idx + 1}.</span>{step}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </main>
    </div>
  )
}
