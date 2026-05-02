import { Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import FriendCard from '../components/FriendCard'
import Loading from '../components/Loading'
import { useTimeline } from '../context/TimelineContext'

export default function Home() {
  const [friends, setFriends] = useState([])
  const [loading, setLoading] = useState(true)
  const { entries } = useTimeline()

  useEffect(() => {
    setLoading(true)
    fetch('/data/friends.json')
      .then((res) => res.json())
      .then((data) => {
        setTimeout(() => {
          setFriends(data)
          setLoading(false)
        }, 500)
      })
  }, [])

  const onTrack = friends.filter((friend) => friend.status === 'on-track').length
  const needAttention = friends.filter((friend) => friend.status !== 'on-track').length
  const thisMonth = entries.filter((entry) => entry.date.startsWith('2026-03') || entry.date.startsWith(new Date().toISOString().slice(0, 7))).length

  return (
    <main className="mx-auto max-w-6xl px-5 pt-16 md:px-8">
      <section className="text-center">
        <h1 className="text-4xl font-extrabold text-ink md:text-5xl">Friends to keep close in your life</h1>
        <p className="mx-auto mt-4 max-w-xl text-muted">Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.</p>
        <button className="mt-8 inline-flex items-center gap-2 rounded bg-keeper px-5 py-3 font-semibold text-white">
          <Plus size={18} /> Add a Friend
        </button>
      </section>

      {loading ? (
        <Loading />
      ) : (
        <>
          <section className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <SummaryCard number={friends.length} label="Total Friends" />
            <SummaryCard number={onTrack} label="On Track" />
            <SummaryCard number={needAttention} label="Need Attention" />
            <SummaryCard number={thisMonth} label="Interactions This Month" />
          </section>

          <div className="my-10 border-t border-slate-200"></div>
          <h2 className="mb-5 text-2xl font-bold text-ink">Your Friends</h2>
          <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {friends.map((friend) => <FriendCard key={friend.id} friend={friend} />)}
          </section>
        </>
      )}
    </main>
  )
}

function SummaryCard({ number, label }) {
  return (
    <div className="rounded-lg bg-white p-8 text-center card-shadow">
      <p className="text-4xl font-extrabold text-keeper">{number}</p>
      <p className="mt-3 text-muted">{label}</p>
    </div>
  )
}
