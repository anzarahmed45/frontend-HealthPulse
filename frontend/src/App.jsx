import React, { useEffect, useState } from 'react'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

export default function App(){
  const [slots, setSlots] = useState([])
  const [name, setName] = useState('')
  const [selected, setSelected] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(()=> {
    fetch(API_BASE + '/slots')
      .then(r => r.json())
      .then(setSlots)
      .catch(e => setMessage('Could not load slots: '+e.message))
  }, [])

  const book = async () => {
    if(!selected || !name) return setMessage('Select a slot and enter your name')
    setMessage('Booking...')
    try{
      const res = await fetch(API_BASE + '/bookings', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({slot_id: selected, user_name: name})
      })
      const js = await res.json()
      if(res.ok){
        setMessage('Booking created: ' + js.status + ' (id: ' + js.id + ')')
      } else {
        setMessage('Error: ' + (js.detail||JSON.stringify(js)))
      }
    } catch(e){
      setMessage('Network error: '+e.message)
    }
  }

  return (
    <div style={{fontFamily: 'sans-serif', padding: 20}}>
      <h1>CareQueue — Book a Doctor Slot</h1>
      <div style={{display:'flex', gap:20}}>
        <div style={{flex:1}}>
          <h3>Available slots</h3>
          {slots.length === 0 && <div>No slots found</div>}
          <ul>
            {slots.map(s => (
              <li key={s.id} style={{marginBottom:10}}>
                <label>
                  <input type="radio" name="slot" value={s.id} onChange={()=>setSelected(s.id)} />
                  {' '}
                  Slot #{s.id} — Doctor ID {s.doctor_id} — {s.start_time}
                </label>
              </li>
            ))}
          </ul>
        </div>
        <div style={{width:300}}>
          <h3>Your details</h3>
          <input placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} style={{width:'100%', padding:8}} />
          <div style={{height:10}}/>
          <button onClick={book} style={{padding:'10px 15px'}}>Book selected slot</button>
          <div style={{height:10}}/>
          <div><strong>Status:</strong> {message}</div>
        </div>
      </div>
    </div>
  )
}
