import Link from 'next/link'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-brandDark">
      <main className="mx-auto w-full max-w-5xl px-6 py-12 sm:px-8">
        <div className="reveal-up reveal-delay-1 flex items-center justify-between gap-4">
          <h1 className="text-[36px] font-bold text-brand">Contact Us</h1>
          <Link href="/" className="rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-brandSoft">Back Home</Link>
        </div>

        <div className="reveal-up reveal-delay-2 mt-8 grid gap-6 rounded-3xl border border-brand/10 bg-white p-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-brandDark">Need support with your order?</h2>
            <p className="mt-3 text-sm text-slate-600">Reach out for help with placing orders, revisions, payment questions, and delivery updates.</p>
            <p className="mt-6 text-sm text-slate-700"><span className="font-semibold">Email:</span> support@studyace.com</p>
            <p className="mt-2 text-sm text-slate-700"><span className="font-semibold">Phone:</span> +1 800 123 4567</p>
          </div>

          <form className="space-y-3 rounded-2xl bg-brandSoft p-5">
            <input className="w-full rounded-xl border border-brand/20 bg-white px-3 py-2" placeholder="Your name" />
            <input className="w-full rounded-xl border border-brand/20 bg-white px-3 py-2" placeholder="Email address" />
            <textarea className="h-28 w-full rounded-xl border border-brand/20 bg-white px-3 py-2" placeholder="How can we help?" />
            <button className="w-full rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brandDark">Send Message</button>
          </form>
        </div>
      </main>
    </div>
  )
}
