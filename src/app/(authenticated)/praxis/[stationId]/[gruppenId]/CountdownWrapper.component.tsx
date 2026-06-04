'use client'


import Countdown from 'react-countdown';
import { useRef, useState } from 'react';

export default function CountdownWrapper() {
  const countdown = useRef<Countdown>(null)
  const [ started, setStarted ] = useState<boolean>(false)

  return (
    <div className="flex justify-between">
      <Countdown
        date={Date.now() + 60000}
        autoStart={false}
        ref={countdown}
        renderer={({ hours, minutes, seconds, completed, api }) => (
          <div className="text-xl">
            {
              !completed
                ? <><b>{ minutes * 60 + seconds }</b> Sekunden</>
                : <div className="font-bold text-rk-red">abgelaufen</div>
            }
          </div>
        )}
      />

      <button
        type="button"
        onClick={() => {
          countdown.current?.getApi().start()
          setStarted(true)
        }}
        disabled={started}
        className="rounded-md bg-green-500 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 disabled:bg-green-700"
      >
        Start
      </button>
    </div>
  )
}
