export const metadata = {
  title: 'love2watch - Channel Logo',
  description: 'YouTube channel logo for love2watch',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
