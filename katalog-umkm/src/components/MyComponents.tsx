import { useState } from 'react';
function MyComponents() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>My Components</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default MyComponents;