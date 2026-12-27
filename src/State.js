import React, { useState } from 'react';

export default function State() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      <h1>Name: {name}</h1>
    </div>
  );
}