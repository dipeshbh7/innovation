import React, { useEffect, useState } from 'react'

export default function UseEffect() {

    const [count, setCount] = useState(0)

    useEffect(() => {

        const interval = setInterval(() => {
            setCount(prev => prev + 1)
        }, 1000)

        return () => clearInterval(interval)

    }, [])

    return (
        <div>
            <h1>{count}</h1>

            <button onClick={() => setCount(prev => prev + 1)}>
                Increase
            </button>

        </div>
    )
}
