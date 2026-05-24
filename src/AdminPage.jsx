import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function AdminPage() {
  const [bookedSeats, setBookedSeats] = useState([]);
  const [price, setPrice] = useState(200);
  const [input, setInput] = useState('');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('bookedSeats') || '[]');
    const savedPrice = JSON.parse(localStorage.getItem('price') || '200');
    setBookedSeats(saved);
    setPrice(savedPrice);
  }, []);

    function handleAddSeat() {
    const seats = input.toUpperCase().trim().split(',').map(s => s.trim()).filter(s => s);
    const updated = [...bookedSeats, ...seats.filter(s => !bookedSeats.includes(s))];
    setBookedSeats(updated);
    localStorage.setItem('bookedSeats', JSON.stringify(updated));
    setInput('');
  }

  function handleRemoveSeat(seat) {
    const updated = bookedSeats.filter(s => s !== seat);
    setBookedSeats(updated);
    localStorage.setItem('bookedSeats', JSON.stringify(updated));
  }

  function handlePriceChange(e) {
    const val = Number(e.target.value);
    setPrice(val);
    localStorage.setItem('price', JSON.stringify(val));
  }

  function handleReset() {
    setBookedSeats([]);
    localStorage.setItem('bookedSeats', JSON.stringify([]));
  }

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h2 style={{ marginBottom: '5px' }}>Admin Panel</h2>
      <p style={{ color: 'gray', marginBottom: '20px' }}>Manage booked seats and pricing</p>

      <div style={{ background: '#f5f6fa', borderRadius: '10px', padding: '16px', marginBottom: '16px' }}>
        <h4 style={{ marginBottom: '8px' }}>Price per Seat</h4>
        <input
          type="number"
          value={price}
          onChange={handlePriceChange}
          style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ccc', width: '100px', textAlign: 'center' }}
        />
      </div>

      <div style={{ background: '#f5f6fa', borderRadius: '10px', padding: '16px', marginBottom: '16px' }}>
        <h4 style={{ marginBottom: '8px' }}>Add Booked Seats</h4>
        <input
          type="text"
          placeholder="e.g. A1, A2, B3"
          value={input}
          onChange={e => setInput(e.target.value)}
          style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ccc', width: '60%', marginRight: '8px' }}
        />
        <button
          onClick={handleAddSeat}
          style={{ padding: '8px 16px', backgroundColor: '#0984e3', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
        >
          Add
        </button>
      </div>

      <div style={{ background: '#f5f6fa', borderRadius: '10px', padding: '16px', marginBottom: '16px' }}>
        <h4 style={{ marginBottom: '8px' }}>Booked Seats</h4>
        {bookedSeats.length === 0 && <p style={{ color: 'gray' }}>No booked seats</p>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
          {bookedSeats.map(seat => (
            <span key={seat} style={{ background: '#e74c3c', color: 'white', padding: '4px 10px', borderRadius: '6px', fontSize: '14px' }}>
              {seat}
              <button onClick={() => handleRemoveSeat(seat)} style={{ marginLeft: '6px', background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontWeight: 'bold' }}>x</button>
            </span>
          ))}
        </div>
      </div>

      <button
        onClick={handleReset}
        style={{ padding: '10px 30px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer' }}
      >
        Reset All
      </button>

      <br /><br />
      <Link to="/booking">
        <button style={{ padding: '10px 24px', backgroundColor: '#0984e3', color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px', cursor: 'pointer' }}>
          ← Go to Booking
        </button>
      </Link>
    </div>
    ) };