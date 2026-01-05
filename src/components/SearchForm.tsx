import React from 'react'

type Props = {
  stations: string[]
  start: string
  end: string
  date: string
  onStartChange: (v: string) => void
  onEndChange: (v: string) => void
  onDateChange: (v: string) => void
  onSearch: (s: string, e: string, d: string) => void
}

export default function SearchForm({ stations, start, end, date, onStartChange, onEndChange, onDateChange, onSearch }: Props) {
  return (
    <form className="card max-w-4xl mx-auto grid gap-4 md:grid-cols-4 md:items-end" onSubmit={(ev) => {
      ev.preventDefault()
      onSearch(start, end, date)
    }}>
      <div className="md:col-span-1">
        <label className="block text-sm font-medium mb-1">Start Station</label>
        <select value={start} onChange={e => onStartChange(e.target.value)} className="w-full border rounded-lg p-2">
          {stations.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="md:col-span-1">
        <label className="block text-sm font-medium mb-1">End Station</label>
        <select value={end} onChange={e => onEndChange(e.target.value)} className="w-full border rounded-lg p-2">
          {stations.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="md:col-span-1">
        <label className="block text-sm font-medium mb-1">Travel Date</label>
        <input type="date" value={date} onChange={e => onDateChange(e.target.value)} className="w-full border rounded-lg p-2" />
      </div>

      <div className="md:col-span-1">
        <button type="submit" className="w-full bg-slBlue text-white rounded-lg py-2 px-4 hover:opacity-95 transition">Search</button>
      </div>
    </form>
  )
}
