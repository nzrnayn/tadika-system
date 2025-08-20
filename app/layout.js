import './globals.css'

export const metadata = {
  title: 'Sistem Pengurusan Tadika Ceria',
  description: 'Platform Pengurusan Tadika Yang Mudah & Berkesan',
  keywords: 'tadika, kindergarten, sistem pengurusan, malaysia',
  authors: [{ name: 'Tadika Ceria' }],
  openGraph: {
    title: 'Sistem Pengurusan Tadika Ceria',
    description: 'Platform Pengurusan Tadika Yang Mudah & Berkesan',
    siteName: 'Tadika Ceria',
    locale: 'ms_MY',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="ms">
      <body>{children}</body>
    </html>
  )
}
