import { Archive, Bell, PhoneCall, Trash2, Video, MessageSquare, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Loading from '../components/Loading'
import { useTimeline } from '../context/TimelineContext'
import { formatDate, labelText, statusClass } from '../utils/format'

export default function FriendDetails() {
  const { id } = useParams()
  const [friend, setFriend] = useState(null)
  const [loading, setLoading] = useState(true)
  const { addEntry } = useTimeline()

  useEffect(() => {
    fetch('/data/friends.json')
      .then((res) => res.json())
      .then((data) => {
        setFriend(data.find((item) => item.id === Number(id)))
        setLoading(false)
      })
  }, [id])

  if (loading) return <Loading />
  if (!friend) return <div className="px-5 py-20 text-center"><h1 className="text-3xl font-bold">Friend not found</h1><Link className="mt-4 inline-block text-keeper underline" to="/">Back Home</Link></div>

  return (
    <main className="mx-auto max-w-6xl px-5 pt-20 md:px-8">
      <section className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <div>
          <div className="rounded-lg bg-white p-8 text-center card-shadow">
            <img src={friend.picture} alt={friend.name} className="mx-auto h-24 w-24 rounded-full object-cover" />
            <h1 className="mt-4 text-2xl font-bold text-ink">{friend.name}</h1>
            <span className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold ${statusClass(friend.status)}`}>{labelText(friend.status)}</span>
            <div className="mt-3 flex justify-center gap-2">
              {friend.tags.map((tag) => <span key={tag} className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase text-emerald-700">{tag}</span>)}
            </div>
            <p className="mt-5 text-lg italic text-muted">"{friend.bio}"</p>
            <p className="mt-3 flex items-center justify-center gap-2 text-muted"><Mail size={16} /> {friend.email}</p>
          </div>
          <div className="mt-5 grid gap-3">
            <button className="rounded border border-slate-200 bg-white px-4 py-4 font-semibold card-shadow"><Bell className="mr-2 inline" size={18} />Snooze 2 Weeks</button>
            <button className="rounded border border-slate-200 bg-white px-4 py-4 font-semibold card-shadow"><Archive className="mr-2 inline" size={18} />Archive</button>
            <button className="rounded border border-slate-200 bg-white px-4 py-4 font-semibold text-red-500 card-shadow"><Trash2 className="mr-2 inline" size={18} />Delete</button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-3">
            <Stat number={friend.days_since_contact} label="Days Since Contact" />
            <Stat number={friend.goal} label="Goal (Days)" />
            <Stat number={formatDate(friend.next_due_date)} label="Next Due" small />
          </div>

          <div className="rounded-lg bg-white p-7 card-shadow sm:flex sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-keeper">Relationship Goal</h2>
              <p className="mt-5 text-lg text-muted">Connect every <strong className="text-ink">{friend.goal} days</strong></p>
            </div>
            <button className="mt-5 rounded border border-slate-200 px-5 py-3 font-semibold sm:mt-0">Edit</button>
          </div>

          <div className="rounded-lg bg-white p-7 card-shadow">
            <h2 className="text-2xl font-semibold text-keeper">Quick Check-In</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <CheckButton icon={PhoneCall} label="Call" onClick={() => addEntry('call', friend.name)} />
              <CheckButton icon={MessageSquare} label="Text" onClick={() => addEntry('text', friend.name)} />
              <CheckButton icon={Video} label="Video" onClick={() => addEntry('video', friend.name)} />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function Stat({ number, label, small }) {
  return (
    <div className="rounded-lg bg-white p-8 text-center card-shadow">
      <p className={`${small ? 'text-3xl' : 'text-4xl'} font-extrabold text-keeper`}>{number}</p>
      <p className="mt-3 text-lg text-muted">{label}</p>
    </div>
  )
}

function CheckButton({ icon: Icon, label, onClick }) {
  return (
    <button onClick={onClick} className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-lg font-medium transition hover:bg-slate-100">
      <Icon className="mx-auto mb-2" size={34} /> {label}
    </button>
  )
}
