import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return <div>
    this is my test div
    <br></br>
    <button type="button" className ="btn btn-primary">Primary</button>
    <button type="button" className ="btn btn-secondary">secondary</button>
    <button type="button" className ="btn btn-success">success</button>
    <br></br>
    <button type="button" className ="btn btn-danger">danger</button>
    <button type="button" className ="btn btn-warning">warning</button>
    <button type="button" className ="btn btn-info">info</button>
    <button type="button" className ="btn btn-light">light</button>
    <br></br>
    <button type="button" className ="btn btn-link">link</button>
    <button type="button" className ="btn btn-dark">dark</button>
  </div>
}

export default App;
