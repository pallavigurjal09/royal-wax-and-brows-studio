const petals = [
  'top-24 left-[8%] text-2xl animate-pulse',
  'top-40 right-[14%] text-3xl animate-pulse',
  'top-[28rem] left-[18%] text-2xl animate-pulse',
  'top-[36rem] right-[8%] text-2xl animate-pulse',
  'top-[58rem] left-[10%] text-3xl animate-pulse',
  'top-[72rem] right-[18%] text-2xl animate-pulse',
  'bottom-[24rem] left-[14%] text-2xl animate-pulse',
  'bottom-24 right-[10%] text-3xl animate-pulse',
]

const blossomBackground =
  'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=1600&q=80'

const browsFace = [
  { name: 'Eyebrow Wax or Thread', price: '£6.00' },
  { name: 'Brow Tint & Shape', price: '£15.00' },
  { name: 'Full Face Wax or Thread', price: '£15.00' },
]

const bodyWaxing = [
  { name: 'Hollywood Wax', price: '£25.00' },
  { name: 'Bikini Line Wax', price: '£13.00' },
  { name: 'High Bikini', price: '£20.00' },
  { name: 'Underarm Wax', price: '£8.00' },
  { name: 'Half-Leg Wax', price: '£15.00' },
  { name: 'Full-Leg Wax', price: '£25.00' },
  { name: 'Full-Arm Wax', price: '£20.00' },
  { name: 'Half-Arm Wax', price: '£13.00' },
  { name: 'Full Body Wax', price: '£90.00' },
]

const menTreatments = [
  { name: 'Men’s Back Wax', price: '£20.00' },
  { name: 'Men’s Back & Shoulder', price: '£25.00' },
  { name: 'Men’s Chest & Abdomen', price: '£25.00' },
]

const lashesTinting = [
  { name: 'LVL Lashes', price: '£25.00' },
  { name: 'Lash Tint', price: '£7.00' },
  { name: 'Brow Tint', price: '£7.00' },
]

const whatsappLink = 'https://wa.me/447436462639'
const reviewLink = 'https://g.page/r/CQ-A_Itb8L50EAI/review'

function PriceRow({ name, price }) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-[#ead6df] py-3 text-lg">
      <span className="font-medium text-black">{name}</span>
      <span className="shrink-0 text-xl font-semibold text-tealdeep">{price}</span>
    </div>
  )
}

function SectionCard({ title, items }) {
  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-soft backdrop-blur-sm transition hover:shadow-[0_0_28px_rgba(88,200,198,0.18)]">
      <div className="mb-5 inline-flex rounded-full border border-turquoise bg-gradient-to-r from-[#ffe6f1] to-[#ddfbf8] px-5 py-2 text-sm font-semibold uppercase tracking-[0.22em] text-tealdeep shadow-sm">
        {title}
      </div>
      <div>
        {items.map((item) => (
          <PriceRow key={item.name} name={item.name} price={item.price} />
        ))}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_#fffafd,_#ffe3ef_26%,_#ffd5e7_52%,_#cff8f5_82%,_#b4efec_100%)] font-body text-black">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: `url(${blossomBackground})` }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.62),transparent_30%,rgba(255,222,236,0.24)_55%,rgba(169,241,237,0.2)_82%,transparent)]" />
      <div className="pointer-events-none absolute inset-0 opacity-90">
        {petals.map((petal, index) => (
          <div
            key={index}
            className={`absolute select-none text-blossom drop-shadow-[0_0_12px_rgba(255,255,255,0.75)] ${petal}`}
          >
            ❀
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.55),transparent_70%)]" />

      <header className="sticky top-0 z-30 border-b border-white/50 bg-[#fff1f7]/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-tealdeep">Royal Wax & Brows Studio</p>
            <h1 className="mt-1 font-heading text-xl font-semibold text-black">Luxury Waxing, Brows & Beauty</h1>
          </div>
          <div className="hidden items-center gap-8 text-sm font-medium text-black/80 md:flex">
            <a href="#services" className="transition hover:text-tealdeep">Services</a>
            <a href="#pricing" className="transition hover:text-tealdeep">Pricing</a>
            <a href="#book" className="transition hover:text-tealdeep">Book</a>
          </div>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-turquoise bg-white/80 px-5 py-2 text-sm font-semibold text-black shadow-[0_0_18px_rgba(88,200,198,0.14)] transition hover:scale-[1.02] hover:bg-white"
          >
            WhatsApp Booking
          </a>
        </div>
      </header>

      <main className="relative">
        <section className="mx-auto max-w-7xl px-6 pb-14 pt-16 lg:px-10 lg:pb-20 lg:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="mb-5 inline-flex items-center rounded-full border border-turquoise bg-white/80 px-4 py-2 text-sm font-medium text-tealdeep shadow-sm backdrop-blur">
                ❀ A beauty space where confidence blossoms
              </div>
              <h2 className="max-w-3xl font-heading text-5xl font-semibold leading-tight text-black md:text-6xl">
                Beautiful brows, smooth skin, and expert care in a friendly, welcoming space.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-black/80">
                At Royal Wax and Brows Studio, every treatment is designed to help you feel comfortable,
                confident, and cared for. Explore our services, view prices, and message us on WhatsApp
                to book your appointment.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-gradient-to-r from-[#f7a8c8] via-[#f9bfd6] to-[#58c8c6] px-7 py-3 text-sm font-semibold text-black shadow-[0_18px_36px_rgba(88,200,198,0.18)] transition hover:scale-[1.02] hover:shadow-[0_0_28px_rgba(88,200,198,0.26)]"
                >
                  Book on WhatsApp
                </a>
                <a
                  href={reviewLink}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-turquoise bg-white/80 px-7 py-3 text-sm font-semibold text-black transition hover:bg-white"
                >
                  Leave a Google Review
                </a>
                <a
                  href="#pricing"
                  className="rounded-full border border-turquoise bg-white/80 px-7 py-3 text-sm font-semibold text-black transition hover:bg-white"
                >
                  View Price List
                </a>
              </div>
              <p className="mt-5 text-sm text-black/75">
                WhatsApp bookings only: <span className="font-semibold text-tealdeep">07436 462639</span>
              </p>
            </div>

            <div className="relative">
              <div className="absolute -left-6 -top-8 h-28 w-28 rounded-full bg-[#ffdfea]/65 blur-2xl" />
              <div className="absolute -bottom-8 -right-4 h-36 w-36 rounded-full bg-[#b8f3ef]/60 blur-2xl" />
              <div className="rounded-[2.5rem] border border-white/70 bg-white/72 p-7 shadow-[0_25px_90px_rgba(88,200,198,0.16)] backdrop-blur-md">
                <div className="pointer-events-none absolute right-10 top-8 text-2xl text-blossom drop-shadow-[0_0_10px_rgba(255,255,255,0.7)] animate-pulse">❀</div>
                <div className="pointer-events-none absolute left-12 bottom-10 text-lg text-turquoise drop-shadow-[0_0_10px_rgba(255,255,255,0.7)] animate-pulse">❀</div>
                <div className="rounded-[2rem] bg-[linear-gradient(145deg,#fff8fc,#ffdbe9,#d9fbf8)] p-8 text-center shadow-[inset_0_1px_18px_rgba(255,255,255,0.55)]">
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-[#79ddd7] bg-white/80 text-4xl text-[#d86fa1] shadow-sm">
                    ❀
                  </div>
                  <h3 className="font-heading text-5xl font-semibold text-[#d86fa1]">Royal</h3>
                  <p className="mt-3 text-2xl font-medium uppercase tracking-[0.18em] text-tealdeep">
                    Wax & Brows Studio
                  </p>
                  <div className="mx-auto mt-6 h-px w-40 bg-gradient-to-r from-transparent via-[#7cd8d3] to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-6 py-4 lg:px-10">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-tealdeep">Our treatments</p>
            <h3 className="mt-3 font-heading text-4xl font-semibold text-black">Signature services</h3>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-black/80">
              From brows and face treatments to intimate waxing, men’s treatments, and lashes,
              everything is clearly organised for quick browsing.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-[2rem] border border-white/70 bg-white/75 p-6 text-center shadow-soft backdrop-blur-sm transition hover:shadow-[0_0_30px_rgba(88,200,198,0.18)]">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#ffeef5] text-2xl shadow-[0_0_16px_rgba(88,200,198,0.12)]">❀</div>
              <h4 className="text-xl font-semibold text-black">Brows & Face</h4>
              <p className="mt-3 text-sm leading-6 text-black/75">Threading, waxing, tinting, shaping, and full-face smooth finish.</p>
            </div>
            <div className="rounded-[2rem] border border-white/70 bg-white/75 p-6 text-center shadow-soft backdrop-blur-sm transition hover:shadow-[0_0_30px_rgba(88,200,198,0.18)]">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#ffeef5] text-2xl shadow-[0_0_16px_rgba(88,200,198,0.12)]">✿</div>
              <h4 className="text-xl font-semibold text-black">Body Waxing</h4>
              <p className="mt-3 text-sm leading-6 text-black/75">Legs, arms, underarms, bikini, Hollywood, and full body waxing.</p>
            </div>
            <div className="rounded-[2rem] border border-white/70 bg-white/75 p-6 text-center shadow-soft backdrop-blur-sm transition hover:shadow-[0_0_30px_rgba(88,200,198,0.18)]">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#ddfbf8] text-2xl shadow-[0_0_16px_rgba(88,200,198,0.12)]">✧</div>
              <h4 className="text-xl font-semibold text-black">Men’s Treatments</h4>
              <p className="mt-3 text-sm leading-6 text-black/75">Back, shoulder, chest, and abdomen waxing in a professional setting.</p>
            </div>
            <div className="rounded-[2rem] border border-white/70 bg-white/75 p-6 text-center shadow-soft backdrop-blur-sm transition hover:shadow-[0_0_30px_rgba(88,200,198,0.18)]">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#ddfbf8] text-2xl shadow-[0_0_16px_rgba(88,200,198,0.12)]">✦</div>
              <h4 className="text-xl font-semibold text-black">Lashes & Tinting</h4>
              <p className="mt-3 text-sm leading-6 text-black/75">LVL lashes plus lash and brow tinting to complete the look.</p>
            </div>
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-tealdeep">Price list</p>
              <h3 className="mt-3 font-heading text-4xl font-semibold text-black">Service menu</h3>
            </div>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-turquoise bg-white/80 px-6 py-3 text-sm font-semibold text-black shadow-sm transition hover:bg-white"
            >
              Message on WhatsApp to book
            </a>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <SectionCard title="Brows & Face" items={browsFace} />
            <SectionCard title="Intimate / Body Waxing" items={bodyWaxing} />
            <SectionCard title="Men’s Treatments" items={menTreatments} />
            <SectionCard title="Lashes & Tinting" items={lashesTinting} />
          </div>
        </section>

        <section id="book" className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
          <div className="rounded-[2.5rem] border border-white/70 bg-[linear-gradient(135deg,rgba(255,255,255,0.76),rgba(255,228,239,0.86),rgba(216,251,248,0.84))] p-8 shadow-soft backdrop-blur-md md:p-12">
            <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-tealdeep">Bookings</p>
                <h3 className="mt-3 font-heading text-4xl font-semibold text-black">Appointments through WhatsApp only</h3>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-black/80">
                  Keep bookings simple and direct. Clients can tap the button below to message you on
                  WhatsApp instantly for availability, appointment times, and treatment queries.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-gradient-to-r from-[#f7a8c8] via-[#f9bfd6] to-[#58c8c6] px-8 py-4 text-base font-semibold text-black shadow-[0_18px_36px_rgba(88,200,198,0.18)] transition hover:scale-[1.02] hover:shadow-[0_0_28px_rgba(88,200,198,0.26)]"
                  >
                    Chat on WhatsApp
                  </a>
                  <a
                    href="tel:07436462639"
                    className="rounded-full border border-turquoise bg-white/80 px-8 py-4 text-base font-semibold text-black transition hover:bg-white"
                  >
                    Call 07436 462639
                  </a>
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/70 bg-white/76 p-7 shadow-[0_12px_36px_rgba(88,200,198,0.12)]">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-tealdeep">Contact</p>
                <div className="mt-5 space-y-4 text-base text-black/80">
                  <p><span className="font-semibold text-tealdeep">Business:</span> Royal Wax and Brows Studio</p>
                  <p><span className="font-semibold text-tealdeep">Phone:</span> 07436 462639</p>
                  <p><span className="font-semibold text-tealdeep">Booking method:</span> WhatsApp only</p>
                  <p><span className="font-semibold text-tealdeep">Address:</span> 16 Royal Arcade, Wigan, WN1 1QH</p>
                  <p><span className="font-semibold text-tealdeep">Google Reviews:</span> Leave us a review online</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="hours" className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
          <div className="rounded-[2.5rem] border border-white/70 bg-white/76 p-8 shadow-soft backdrop-blur-md md:p-12">
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-tealdeep">Opening hours</p>
              <h3 className="mt-3 font-heading text-4xl font-semibold text-black">Visit us in Royal Arcade</h3>
            </div>
            <div className="grid gap-3 text-base text-black/80 md:grid-cols-2">
              <p><span className="font-semibold text-tealdeep">Monday:</span> 10:00 AM – 2:30 PM</p>
              <p><span className="font-semibold text-tealdeep">Tuesday:</span> 10:00 AM – 2:30 PM</p>
              <p><span className="font-semibold text-tealdeep">Wednesday:</span> 10:00 AM – 5:00 PM</p>
              <p><span className="font-semibold text-tealdeep">Thursday:</span> 10:00 AM – 5:00 PM</p>
              <p><span className="font-semibold text-tealdeep">Friday:</span> 10:00 AM – 5:00 PM</p>
              <p><span className="font-semibold text-tealdeep">Saturday:</span> 10:00 AM – 11:30 AM, 1:30 PM – 4:00 PM</p>
              <p><span className="font-semibold text-tealdeep">Sunday:</span> Closed</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/50 bg-[#fff1f7]/60">
        <div className="mx-auto max-w-7xl px-6 py-8 text-center text-sm text-black/70 lg:px-10">
          © 2026 Royal Wax and Brows Studio • Luxury waxing, brows, lashes & tinting
        </div>
      </footer>
    </div>
  )
}
