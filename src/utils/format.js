export const formatDate = (dateText) => {
  const date = new Date(dateText)
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export const statusClass = (status) => {
  if (status === 'overdue') return 'bg-red-500 text-white'
  if (status === 'almost due') return 'bg-amber-400 text-white'
  return 'bg-emerald-200 text-keeper'
}

export const labelText = (status) => {
  if (status === 'overdue') return 'Overdue'
  if (status === 'almost due') return 'Almost Due'
  return 'On-Track'
}
