"use client"

import { Button } from "@/components/ui/button"
import { useCounterStore } from "@/store/use-counter-store"

export function CounterDemo() {
  const { count, increment, decrement, reset } = useCounterStore()

  return (
    <div className="flex items-center gap-3">
      <Button variant="outline" size="icon" onClick={decrement}>
        -
      </Button>
      <span className="w-10 text-center text-lg font-medium">{count}</span>
      <Button variant="outline" size="icon" onClick={increment}>
        +
      </Button>
      <Button variant="ghost" onClick={reset}>
        Reset
      </Button>
    </div>
  )
}
