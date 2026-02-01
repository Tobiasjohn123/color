import React, { useState } from 'react'
import SingleColor from './SingleColor'

function App() {
  const [colors, setColors] = useState([])
  const [input, setInput] = useState("")

  function Gencolors() {
    const colorArray = []
    for (let i = 0; i < 10; i++) {
      const random = '#' + Math.floor(Math.random() * 16777215).toString(16)
      colorArray.push(random)
    }
    return colorArray
  }

  const handleSubmit = () => {
    const newCol = Gencolors() // Fixed typo: Gencolors not Genecolors
    setColors(newCol)
  }

  return (
    <>
      <h2>color generator project</h2>
      
      <div className="d-flex">
        <input type="text" className="form-control me-2" value={input} onChange={(e) => setInput(e.target.value)} />
        <button className="btn btn-primary" onClick={handleSubmit}>submit</button>
    
      </div>
<div className="color-cont" style={{
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', // MINIMUM 300px width!
  gap: '2rem',
  padding: '2rem'
}}>
  {colors.map((col, index) => (
    <div 
      key={index}
      style={{
        height: '300px',  // 300px x 300px squares!
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: '20px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
        overflow: 'hidden'
      }}
    >
      <SingleColor col={col} style={{ width: '100%', height: '100%' }} />
    </div>
  ))}
</div>
     
    </>
  )
  // Missing: Closing brace for the App component
}

export default App