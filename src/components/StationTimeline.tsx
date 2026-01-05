import React from 'react'

type Station = {
  name: string
  arrivalTime: string
  departureTime: string
}

export default function StationTimeline({ stations, selectedStart, selectedEnd }:{ stations: Station[], selectedStart: string, selectedEnd: string }) {
  return (
    <ol className="space-y-2">
      {stations.map((s, idx) => {
        const isStart = s.name.toLowerCase() === selectedStart.toLowerCase()
        const isEnd = s.name.toLowerCase() === selectedEnd.toLowerCase()
        return (
          <li key={s.name} className={`flex items-center gap-3 p-2 rounded ${isStart || isEnd ? 'bg-slate-100' : ''}`}>
            <div className="w-10 text-right text-xs">
              <div className="font-medium">{s.arrivalTime}</div>
              <div className="text-[11px] text-slate-500">arr</div>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div className="font-medium">{s.name} {isStart && <span className="ml-2 text-xs text-white bg-slBlue rounded px-2">Start</span>} {isEnd && <span className="ml-2 text-xs text-white bg-slAccent rounded px-2">End</span>}</div>
                <div className="text-xs text-slate-500">{s.departureTime}</div>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
