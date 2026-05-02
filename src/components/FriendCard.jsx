import { Link } from 'react-router-dom'
import { labelText, statusClass } from '../utils/format'

export default function FriendCard({ friend }) {
  return (
    <Link to={`/friends/${friend.id}`} className="block rounded-lg bg-white p-7 text-center card-shadow transition hover:-translate-y-1 hover:shadow-xl">
      <img src={friend.picture} alt={friend.name} className="mx-auto h-20 w-20 rounded-full object-cover" />
      <h3 className="mt-5 text-xl font-bold text-ink">{friend.name}</h3>
      <p className="mt-1 text-sm text-muted">{friend.days_since_contact}d ago</p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {friend.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase text-emerald-700">{tag}</span>
        ))}
      </div>
      <span className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold ${statusClass(friend.status)}`}>{labelText(friend.status)}</span>
    </Link>
  )
}
