export const dynamic = 'force-static'

export default function NestedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <h2>Nested Layout (should be static)</h2>
      {children}
    </div>
  )
}
