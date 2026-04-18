import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-forest px-6 py-32 text-center">
      <p className="mb-8 font-syne text-label font-extrabold uppercase tracking-[0.5em] text-gold">
        VAULT
      </p>
      <h1 className="mb-6 font-cormorant font-light text-display-lg text-off-white">
        <span className="italic text-gold">404</span> — not here.
      </h1>
      <p className="mx-auto mb-12 max-w-[480px] font-cormorant text-body-lg italic text-sage-pale/70">
        The page you are looking for has been moved, renamed, or never existed.
      </p>
      <Link
        href="/"
        data-cursor="cta"
        className="inline-block border border-gold/40 bg-transparent px-8 py-4 font-syne text-micro uppercase tracking-[0.3em] text-gold transition-all hover:border-gold hover:bg-gold/5"
      >
        Return home
      </Link>
    </main>
  )
}
