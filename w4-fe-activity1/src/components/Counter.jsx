import './Counter.css';
import {useState} from 'react';


const Counter = () => {
  //console.log(useState('light'));

  const [theme, setTheme] = useState('light');

  const [count, setCount] = useState(0);

  const [toggle, setToggle] = useState('light');

  // const Counter = () => {
  //   setCount(count+ 1)
  //   //  <button onClick={Counter} >
  // }


  return (
    <div className={`state ${theme}`}>
      <h1>UseState Component</h1>
      <button onClick={() => setTheme('dark')}>Dark</button>
      <button onClick={() => setTheme('light')}>Light</button>
      <button onClick={() => setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light')}>Toggle</button>
      <h2>DISPLAY COUNT HERE: {count}</h2>
      <button onClick={() => setCount(count +1)}>
        Increment
      </button>
      <button onClick={() => setCount(count -1)}>
        Decrement
      </button>
    </div>
  );
};

export default Counter;
