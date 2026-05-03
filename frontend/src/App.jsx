import { useEffect, useState } from 'react'

function App() {
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    fetch('http://localhost:5000/tasks')
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.log("Backend not started yet"));
  }, [])

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: '#005fb8' }}>Celebal Project Monitor</h1>
      <div style={{ background: '#eee', padding: '20px', borderRadius: '8px' }}>
        {tasks.map(t => (
          <p key={t.Id}><strong>{t.Title}</strong>: {t.Done ? "✅" : "⏳"}</p>
        ))}
      </div>
    </div>
  )
}
export default App