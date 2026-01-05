import React, { useMemo, useState } from 'react'
import { getStationsBetween, calculateJourneyTime } from '../utils'
import StationTimeline from './StationTimeline'

type Station = {
  name: string
  arrivalTime: string
  departureTime: string
}

type Train = {
  id: string
  name: string
  type: string
  stations: Station[]
}

export default function TrainCard({ train, selectedStart, selectedEnd }: { train: Train, selectedStart: string, selectedEnd: string }) {
  const [open, setOpen] = useState(false)
  const between = useMemo(() => getStationsBetween(train as any, selectedStart, selectedEnd), [train, selectedStart, selectedEnd])
  const start = between[0]
  const end = between[between.length - 1]
  const duration = start && end ? calculateJourneyTime(start.departureTime, end.arrivalTime) : null

  const isExpress = train.type.toLowerCase().includes('intercity') || train.type.toLowerCase().includes('express')

  return (
    <article className="card">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-semibold">{train.name}</h3>
            <span className="text-sm text-slate-500">#{train.id}</span>
            {isExpress && <span className="ml-2 inline-block text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">Express</span>}
            <span className="ml-2 text-sm px-2 py-1 rounded text-slate-600 border">{train.type}</span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-4">
            <div>
              <div className="text-xs text-slate-500">From</div>
              <div className="font-medium">{start?.name} <span className="text-slate-500">— {start?.departureTime}</span></div>
            </div>
            <div>
              <div className="text-xs text-slate-500">To</div>
              <div className="font-medium">{end?.name} <span className="text-slate-500">— {end?.arrivalTime}</span></div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Duration</div>
              <div className="font-medium">{duration?.asString ?? '—'}</div>
            </div>
            <div className="text-right">
              <button onClick={() => setOpen(o => !o)} className="mt-1 text-sm text-slate-600 underline">{open ? 'Hide stops' : 'Show stops'}</button>
            </div>
          </div>
        </div>
      </div>

      {open && <div className="mt-4"><StationTimeline stations={between} selectedStart={selectedStart} selectedEnd={selectedEnd} /></div>}
    </article>
  )
}
