import Link from 'next/link'
import Image from 'next/image'
import { t } from '../lib/i18n'

export default function Header({ locale = 'en' }: { locale?: 'fa'|'en' }) {
  return (
    <header className="w-full py-4 px-6 flex items-center justify-between bg-[linear-gradient(90deg,var(--gold),var(--rose))] text-black rounded-b-2xl shadow-xl">
      <div className="flex items-center gap-3">
        <Image src="/logo.svg" alt="logo" width={40} height={40} />
        <div className="font-bold text-lg text-white">{t(locale,'brand')}</div>
      </div>
      <nav className="flex gap-4">
        <Link href="/" className="header-link">Home</Link>
        <Link href="/create" className="header-link">Create</Link>
        <Link href="/dashboard" className="header-link">Dashboard</Link>
      </nav>
    </header>
  )
}
