import './globals.css'
import Header from '../components/Header'

export const metadata = { title: 'Didgar Pro MVP', description: 'Luxury MVP' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = 'en'
  return (
    <html lang={locale}>
      <body>
        <Header locale={locale} />
        <main className="mx-auto max-w-6xl p-6">{children}</main>
      </body>
    </html>
  )
}
