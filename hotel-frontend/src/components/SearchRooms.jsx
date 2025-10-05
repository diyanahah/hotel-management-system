import { useState } from 'react';

export default function SearchRooms() {
  const [type, setType] = useState('1');
  const [start,setStart] = useState('');
  const [end,setEnd] = useState('');
  const [rooms,setRooms] = useState([]);

  async function search(e){
    e.preventDefault();
    const res = await fetch(`/api/rooms/available?type=${type}&start=${start}&end=${end}`);
    const data = await res.json();
    setRooms(data);
  }

  async function book(roomId){
    // temporary demo customer data
    const body = {
      customer: { name: 'Demo Guest', email: 'demo@example.com', phone: '9999999999' },
      room_id: roomId,
      checkin_date: start,
      checkout_date: end
    };
    const res = await fetch('/api/bookings', {
      method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify(body)
    });
    const j = await res.json();
    if(res.ok) alert('Booked! booking id: '+j.booking_id);
    else alert('Error: '+ (j.error || 'unknown'));
  }

  return (
    <div>
      <form onSubmit={search}>
        <input type="date" value={start} onChange={e=>setStart(e.target.value)} required />
        <input type="date" value={end} onChange={e=>setEnd(e.target.value)} required />
        <select value={type} onChange={e=>setType(e.target.value)}>
          <option value="1">Single</option>
          <option value="2">Double</option>
          <option value="3">Suite</option>
        </select>
        <button>Search</button>
      </form>

      <ul>
        {rooms.map(r => (
          <li key={r.id}>
            {r.room_number} — {r.room_type} — {r.price_per_night}
            <button onClick={()=>book(r.id)}>Book</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
