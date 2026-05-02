import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell, Legend } from 'recharts'
import { useTimeline } from '../context/TimelineContext'

export default function Stats() {
  const { entries } = useTimeline()
  const data = ['text', 'call', 'video'].map((type) => ({
    name: type[0].toUpperCase() + type.slice(1),
    value: entries.filter((entry) => entry.type === type).length
  }))
  const colors = ['#7C3AED', '#1F4F40', '#34A66E']

  return (
    <main className="mx-auto max-w-6xl px-5 pt-20 md:px-8">
      <h1 className="text-4xl font-extrabold text-ink md:text-5xl">Friendship Analytics</h1>
      <section className="mt-10 rounded-lg bg-white p-8 card-shadow">
        <h2 className="text-2xl font-semibold text-keeper">By Interaction Type</h2>
        <div className="mx-auto mt-5 h-[320px] max-w-lg">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" innerRadius={75} outerRadius={115} paddingAngle={8} cornerRadius={12}>
                {data.map((item, index) => <Cell key={item.name} fill={colors[index]} />)}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>
    </main>
  )
}
