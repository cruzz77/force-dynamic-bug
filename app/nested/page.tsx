export const dynamic = 'force-dynamic'

export default function NestedPage() {
  return (
    <div>
      <p>Nested Page (should be dynamic): {Date.now()}</p>
    </div>
  )
}
