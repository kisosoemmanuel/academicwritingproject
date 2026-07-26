import Link from 'next/link'

const faqs = [
  {
    q: 'How do I place an order?',
    a: 'Sign up as a student, upload your instructions, choose your deadline, and complete payment.',
  },
  {
    q: 'Can I chat with my writer?',
    a: 'Yes, each order has a direct chat channel for updates and clarifications.',
  },
  {
    q: 'Can I request revisions?',
    a: 'Yes, you can submit revision requests from your order page during the revision window.',
  },
  {
    q: 'How do writers receive tasks?',
    a: 'Writers get matched based on expertise and can accept tasks that fit their schedule.',
  },
  {
    q: 'Are payments secure?',
    a: 'Yes, payments are protected and only released according to platform delivery flow.',
  },
  {
    q: 'Can I track my order status?',
    a: 'Yes, status updates appear in real time from started to completed.',
  },
]

export default function FaqsPage() {
  return (
    <div className="min-h-screen bg-white text-brandDark">
      <main className="mx-auto w-full max-w-5xl px-6 py-12 sm:px-8">
        <div className="reveal-up reveal-delay-1 flex items-center justify-between gap-4">
          <h1 className="text-[36px] font-bold text-brand">FAQs</h1>
          <Link href="/" className="rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-brandSoft">Back Home</Link>
        </div>
        <div className="reveal-up reveal-delay-2 mt-8 grid gap-4 md:grid-cols-2">
          {faqs.map((item) => (
            <div key={item.q} className="rounded-2xl border border-brand/10 bg-white p-5">
              <p className="font-semibold text-brandDark">{item.q}</p>
              <p className="mt-2 text-sm text-slate-600">{item.a}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
