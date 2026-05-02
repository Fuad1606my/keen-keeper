import React, { createContext, useContext, useEffect, useState } from "react";
const TimelineContext = createContext(null)

export function TimelineProvider({ children }) {
  const [entries, setEntries] = useState([])
  const [toast, setToast] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('keenkeeper_timeline')
    if (saved) {
      setEntries(JSON.parse(saved))
      return
    }
    fetch('/data/timeline.json')
      .then((res) => res.json())
      .then((data) => setEntries(data))
  }, [])

  useEffect(() => {
    if (entries.length) localStorage.setItem('keenkeeper_timeline', JSON.stringify(entries))
  }, [entries])

  const addEntry = (type, friendName) => {
    const title = `${type[0].toUpperCase() + type.slice(1)} with ${friendName}`
    const newEntry = {
      id: Date.now(),
      type,
      title,
      date: new Date().toISOString().slice(0, 10)
    }
    setEntries((oldEntries) => [newEntry, ...oldEntries])
    setToast(`${title} added to timeline`)
    setTimeout(() => setToast(''), 2400)
  }

  return (
    <TimelineContext.Provider value={{ entries, addEntry, toast }}>
      {children}
      {toast && <div className="fixed bottom-5 right-5 z-50 rounded-lg bg-keeper px-5 py-3 text-sm font-semibold text-white shadow-lg">{toast}</div>}
    </TimelineContext.Provider>
  )
}

export const useTimeline = () => useContext(TimelineContext)
