import React from 'react'
import './styles.css'

export const metadata = {
  description: 'Events Portal — powered by Payload CMS',
  title: 'Events Portal',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en">
      <body>
        <nav className="portal-nav">
          <a href="/events">Events Portal</a>
          <a href="/login" className="nav-login">Login</a>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  )
}
