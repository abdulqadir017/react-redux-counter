import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from './features/counter/counterSlice';

function App() {
  
  const count = useSelector((state) => state.counter.value);
  
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: 'center', marginTop: '100px', fontFamily: 'sans-serif' }}>
      <h1>React Redux Toolkit </h1>
      <h2>Count: {count}</h2>

      <button
        onClick={() => dispatch(increment())}
        style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer' }}
      >
        Increment (+)
      </button>

      <button
        onClick={() => dispatch(decrement())}
        style={{ padding: '10px 20px', cursor: 'pointer' }}
      >
        Decrement (-)
      </button>
    </div>
  );
}

export default App;