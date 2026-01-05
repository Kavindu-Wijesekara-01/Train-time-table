import React, { useMemo, useState } from 'react'
import SearchForm from './components/SearchForm'
import TrainList from './components/TrainList'
import { getAllStations } from './utils'

export default function App() {
  const stations = useMemo(() => getAllStations(), [])
  const [start, setStart] = useState<string>(stations[0] || '')
  const [end, setEnd] = useState<string>(stations[stations.length - 1] || '')
  const [date, setDate] = useState<string>(new Date().toISOString().slice(0,10))
  const [results, setResults] = useState<any[] | null>(null)

  return (
    <div className="min-h-screen p-4 md:p-8">
      <header className="max-w-4xl mx-auto mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-tr from-slBlue to-slAccent rounded-full flex items-center justify-center text-white font-bold">SL</div>
          <div>
            <h1 className="text-2xl font-semibold">Sri Lanka Train Timetable</h1>
            <p className="text-sm text-slate-600">Search coastal trains (Colombo ↔ Matara) — single-file JSON, client-side</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto">
        <SearchForm
          stations={stations}
          start={start}
          end={end}
          date={date}
          onStartChange={setStart}
          onEndChange={setEnd}
          onDateChange={setDate}
          onSearch={(s,e,d) => setResults(null) || import('./utils').then(m => {
            const res = m.getAvailableTrains(s,e,new Date(d))
            setResults(res)
          })}
        />

        <section className="mt-6">
          {results === null ? (
            <div className="text-center text-slate-500 py-12 card">
              <p className="mb-2">Enter route and click <strong>Search</strong> to see available trains.</p>
              <p className="text-sm">This app uses a single local JSON file with realistic schedules. Times are illustrative but consistent.</p>
            </div>
          ) : results.length === 0 ? (
            <div className="text-center text-slate-700 py-12 card">
              <h2 className="text-lg font-semibold">No trains available</h2>
              <p className="mt-2">No trains match that route or date. Try a different date or stations.</p>
            </div>
          ) : (
            <TrainList trains={results} selectedStart={start} selectedEnd={end} />
          )}
        </section>
      </main>
    </div>
  )
}
