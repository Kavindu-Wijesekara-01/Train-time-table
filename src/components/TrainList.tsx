import React from 'react'
import TrainCard from './TrainCard'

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

export default function TrainList({ trains, selectedStart, selectedEnd }:{ trains: Train[], selectedStart: string, selectedEnd: string }) {
  return (
    <div className="space-y-4">
      {trains.map(t => (
        <TrainCard key={t.id} train={t} selectedStart={selectedStart} selectedEnd={selectedEnd} />
      ))}
    </div>
  )
}
