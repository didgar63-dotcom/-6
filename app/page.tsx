import { t } from '../lib/i18n'
import Image from 'next/image'

export default function Page() {
  const locale = 'en'
  return (
    <section className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h1 className="text-5xl font-extrabold" style={{ color: 'var(--gold)' }}>{t(locale,'brand')}</h1>
        <p className="mt-4 text-lg text-gray-300">{t(locale,'tagline')}</p>
      </div>
      <div className="p-6 card">
        <Image src="/logo.svg" alt="logo" width={120} height={120} />
        <div className="mt-4 text-sm text-gray-200">RTL & i18n demo ready.</div>
      </div>
    </section>
  )
}
