import { CalendarDays, Handshake, MessageCircle, Phone, Video } from 'lucide-react'
import { useState } from 'react'
import { useTimeline } from '../context/TimelineContext'
import { formatDate } from '../utils/format'

const filters = ['all', 'call', 'text', 'video']

export default function Timeline() {
  const { entries } = useTimeline()
  const [filter, setFilter] = useState('all')
  const filteredEntries = entries
    .filter((entry) => filter === 'all' || entry.type === filter)
    .sort((a, b) => new Date(b.date) - new Date(a.date))

  return (
    <main className="mx-auto max-w-4xl px-5 pt-16 md:px-8">
      <h1 className="text-4xl font-extrabold text-ink md:text-5xl">Timeline</h1>
      <select value={filter} onChange={(event) => setFilter(event.target.value)} className="mt-8 w-full max-w-xs rounded-lg border border-slate-200 bg-white px-4 py-4 text-muted outline-none">
        <option value="all">Filter timeline</option>
        {filters.slice(1).map((item) => <option key={item} value={item}>{item[0].toUpperCase() + item.slice(1)}</option>)}
      </select>
      <section className="mt-6 space-y-5">
        {filteredEntries.map((entry) => <TimelineItem key={entry.id} entry={entry} />)}
        {!filteredEntries.length && <p className="rounded-lg bg-white p-6 text-muted card-shadow">No timeline entries found.</p>}
      </section>
    </main>
  )
}

function TimelineItem({ entry }) {
  const Icon = entry.type === 'call' ? Phone : entry.type === 'text' ? MessageCircle : entry.type === 'video' ? Video : Handshake
  return (
    <article className="flex items-center gap-5 rounded-lg bg-white p-5 card-shadow">
      <IconBox icon={Icon} />
      <div>
        <h2 className="text-lg font-semibold text-muted"><span className="font-bold text-keeper">{entry.title.split(' with ')[0]}</span> with {entry.title.split(' with ')[1]}</h2>
        <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-muted"><CalendarDays size={14} /> {formatDate(entry.date)}</p>
      </div>
    </article>
  )
}

function IconBox({ icon: Icon }) {
  return <div className="flex h-12 w-12 shrink-0 items-center justify-center text-3xl"><Icon size={34} /></div>
}
