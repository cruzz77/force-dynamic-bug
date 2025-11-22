export const dynamic = 'force-static'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <h1>Root Layout (should be static)</h1>
        {children}
      </body>
    </html>
  )
}
