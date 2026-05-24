import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ROWS = ['A', 'B', 'C', 'D', 'E'];
const COLS = [1, 2, 3, 4, 5, 6];

export default function BookingPage() {
  const [bookedSeats, setBookedSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [price, setPrice] = useState(200);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('bookedSeats') || '[]');
    const savedPrice = JSON.parse(localStorage.getItem('price') || '200');
    setBookedSeats(saved);
    setPrice(savedPrice);
  }, []);

  function handleSeatClick(seat) {
    if (bookedSeats.includes(seat)) return;
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seat));
    } else {
      if (selectedSeats.length >= 5) return;
      setSelectedSeats([...selectedSeats, seat]);
    }
  }

  function handleBook() {
    const updated = [...bookedSeats, ...selectedSeats];
    setBookedSeats(updated);
    localStorage.setItem('bookedSeats', JSON.stringify(updated));
    setSelectedSeats([]);
  }

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h2 style={{ marginBottom: '5px' }}>🎬 Movie Seat Booking</h2>
      <p style={{ color: 'gray', marginBottom: '20px' }}>Select up to 5 seats</p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '20px' }}>
        <span>⬜ Available</span>
        <span style={{ color: 'green' }}>🟩 Selected</span>
        <span style={{ color: 'red' }}>🟥 Booked</span>
      </div>

      <div>
        {ROWS.map(row => (
          <div key={row} style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
            {COLS.map(col => {
              const seat = `${row}${col}`;
              const isBooked = bookedSeats.includes(seat);
              const isSelected = selectedSeats.includes(seat);
              return (
                <button
                  key={seat}
                  onClick={() => handleSeatClick(seat)}
                  style={{
                    width: '55px', height: '55px',
                    cursor: isBooked ? 'not-allowed' : 'pointer',
                    backgroundColor: isBooked ? '#e74c3c' : isSelected ? '#2ecc71' : '#dfe6e9',
                    color: isBooked || isSelected ? 'white' : '#2d3436',
                    border: 'none', borderRadius: '8px',
                    fontWeight: 'bold', fontSize: '13px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.15)'
                  }}
                >
                  {seat}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div style={{ marginTop: '24px', background: '#f5f6fa', borderRadius: '10px', padding: '16px' }}>
        <p><b>Selected Seats:</b> {selectedSeats.join(', ') || 'None'}</p>
        <p><b>Total Seats:</b> {selectedSeats.length}</p>
        <p><b>Total Price:</b> ₹{selectedSeats.length * price}</p>
      </div>

      <button
        onClick={handleBook}
        disabled={selectedSeats.length === 0}
        style={{
          marginTop: '16px', padding: '10px 30px',
          backgroundColor: selectedSeats.length === 0 ? '#b2bec3' : '#0984e3',
          color: 'white', border: 'none', borderRadius: '8px',
          fontSize: '16px', cursor: selectedSeats.length === 0 ? 'not-allowed' : 'pointer'
        }}
      >
        Book Now
      </button>

      <br /><br />
      <Link to="/admin">
        <button style={{ padding: '10px 24px', backgroundColor: '#6c5ce7', color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px', cursor: 'pointer' }}>
          Go to Admin →
        </button>
      </Link>
    </div>
  );
  
}