import dynamic from 'next/dynamic'

const FactAssistModal = dynamic(()=>import('../../components/FactAssistModal'), { ssr: false })

export default function CreatePage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold" style={{ color: 'var(--gold)' }}>Create</h2>
      <div className="card">
        <FactAssistModal />
      </div>
    </div>
  )
}
