import { useState } from 'react'
import { useBatteryStatus } from 'react-haiku'
import { useDeviceOS } from "react-haiku";
import { useInputValue } from "react-haiku";
import { useToggle } from 'react-haiku';
import { useClipboard } from "react-haiku";

import './App.css'

function App() {

  const [count, setCount] = useState(0);
  const {level, isCharging} = useBatteryStatus();
  const deviceOS = useDeviceOS();
  const [inputValue, setInputValue] = useInputValue('');
  const [theme, toggletheme] = useToggle('light', ['light', 'dark']);
  const clipboard = useClipboard();

  const add = () => {
    setCount(count + 1);
  }



  return (
    <div id="introduction">
      <div>
        <h1 id="hello-text"> Hello Im Kolli</h1>
        <p>I create and build web applications</p>
      </div>

      <div id="Professions">
        <h2>Full Stack Developer</h2>
      </div>
      <p>{count}</p>
      <button onClick={add}>Click Me</button>
        <p>Battery Level: {level}</p>
        <p>Is Battery Charging: {isCharging ? "True" : "False"}</p>
        <p>Your OS: {deviceOS}</p>
        <input onChange={setInputValue} />
        <p>{inputValue}</p>
        <button onClick={() => handleThemeChange()}>Toggle Theme</button>
        <button onClick={() => clipboard.copy('kolli is goated')}>
            {clipboard.copied ? 'Copied!' : 'Copy!'}
        </button>
    </div>
  );
}

export default App
