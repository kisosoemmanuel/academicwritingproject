import Link from 'next/link'

const reviews = [
  { name: 'Ariana M.', role: 'Nursing Student', text: 'Excellent quality and very clear referencing.', pfp: 'https://i.pravatar.cc/120?img=11' },
  { name: 'Kofi A.', role: 'Writer', text: 'The dashboard keeps tasks organized and smooth.', pfp: 'https://i.pravatar.cc/120?img=12' },
  { name: 'Maya J.', role: 'Business Student', text: 'Delivery was early and exactly what I requested.', pfp: 'https://i.pravatar.cc/120?img=13' },
  { name: 'Liam O.', role: 'Law Student', text: 'Communication was fast and revisions were simple.', pfp: 'https://i.pravatar.cc/120?img=14' },
  { name: 'Sara K.', role: 'Psychology Student', text: 'Really reliable when deadlines are tight.', pfp: 'https://i.pravatar.cc/120?img=15' },
  { name: 'Daniel R.', role: 'Writer', text: 'Consistent flow of assignments and clear briefs.', pfp: 'https://i.pravatar.cc/120?img=16' },
  { name: 'Fatima N.', role: 'Public Health Student', text: 'Great structure and proper citation style.', pfp: 'https://i.pravatar.cc/120?img=17' },
  { name: 'Ethan P.', role: 'Engineering Student', text: 'Very detailed work and always on-time delivery.', pfp: 'https://i.pravatar.cc/120?img=18' },
  { name: 'Chloe B.', role: 'Economics Student', text: 'I like the chat and tracking experience a lot.', pfp: 'https://i.pravatar.cc/120?img=19' },
  { name: 'Noah T.', role: 'Writer', text: 'Support is responsive and payouts are reliable.', pfp: 'https://i.pravatar.cc/120?img=20' },
]

export default function ReviewsPage() {
  return (
    <div className="min-h-screen bg-white text-brandDark">
      <main className="mx-auto w-full max-w-6xl px-6 py-12 sm:px-8">
        <div className="reveal-up reveal-delay-1 flex items-center justify-between gap-4">
          <h1 className="text-[36px] font-bold text-brand">All Reviews</h1>
          <Link href="/" className="rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-brandSoft">Back Home</Link>
        </div>

        <div className="reveal-up reveal-delay-2 mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((item) => (
            <div key={item.name} className="rounded-2xl border border-brand/10 bg-white p-5">
              <div className="flex items-center gap-3">
                <img src={item.pfp} alt={`${item.name} profile`} className="h-12 w-12 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-brandDark">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.role}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-600">"{item.text}"</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
