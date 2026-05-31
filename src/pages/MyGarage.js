import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import carsData from '../data/carsData';
import '../styles/MyGarage.css';

function MyGarage() {
  const [favorites, setFavorites] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [bookingName, setBookingName] = useState('');
  const [bookingCarId, setBookingCarId] = useState('');
  const [bookingDate, setBookingDate] = useState('');

  useEffect(() => {
    const savedFavs = localStorage.getItem('favorites');
    if (savedFavs) setFavorites(JSON.parse(savedFavs));

    const savedBookings = localStorage.getItem('bookings');
    if (savedBookings) setBookings(JSON.parse(savedBookings));
  }, []);

  const removeFavorite = (id) => {
    const updated = favorites.filter(f => f !== id);
    setFavorites(updated);
    localStorage.setItem('favorites', JSON.stringify(updated));
  };

  const addBooking = () => {
    if (!bookingName.trim() || !bookingCarId || !bookingDate) return;
    const car = carsData.find(c => c.id === parseInt(bookingCarId));
    const newBooking = {
      id: Date.now(),
      name: bookingName,
      carName: car.name,
      carId: car.id,
      date: bookingDate
    };
    const updated = [...bookings, newBooking];
    setBookings(updated);
    localStorage.setItem('bookings', JSON.stringify(updated));
    setBookingName('');
    setBookingCarId('');
    setBookingDate('');
  };

  const deleteBooking = (id) => {
    const updated = bookings.filter(b => b.id !== id);
    setBookings(updated);
    localStorage.setItem('bookings', JSON.stringify(updated));
  };

  const favoriteCars = carsData.filter(c => favorites.includes(c.id));

  return (
    <div className="garage-page">
      <div className="container py-5">

        <h2 className="garage-title text-center">My <span className="gold-text">Garage</span></h2>
        <p className="garage-subtitle text-center">Your saved cars and test drive bookings</p>

        {/* Favorites Section */}
        <div className="garage-section mt-5">
          <h4 className="section-heading">❤️ My Favorites ({favoriteCars.length})</h4>

          {favoriteCars.length === 0 ? (
            <div className="empty-state text-center">
              <p>You haven't added any favorites yet.</p>
              <Link to="/gallery" className="btn btn-gold mt-2">Browse Gallery</Link>
            </div>
          ) : (
            <div className="row">
              {favoriteCars.map(car => (
                <div className="col-md-6 col-lg-4 mb-4" key={car.id}>
                  <div className="garage-car-card">
                    <img src={car.image} alt={car.name} className="garage-car-img" />
                    <div className="garage-car-info">
                      <h5 className="garage-car-name">{car.name}</h5>
                      <p className="garage-car-price">${car.price.toLocaleString()}</p>
                      <div className="garage-car-actions">
                        <Link to={`/car/${car.id}`} className="btn btn-gold-sm me-2">Details</Link>
                        <button
                          className="btn btn-danger-sm"
                          onClick={() => removeFavorite(car.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Test Drive Booking Section */}
        <div className="garage-section mt-5">
          <h4 className="section-heading">🔑 Book a Test Drive</h4>

          <div className="booking-form">
            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="booking-label">Your Name</label>
                <input
                  type="text"
                  className="form-control booking-input"
                  placeholder="Enter your name"
                  value={bookingName}
                  onChange={(e) => setBookingName(e.target.value)}
                />
              </div>
              <div className="col-md-4 mb-3">
                <label className="booking-label">Select Car</label>
                <select
                  className="form-select booking-input"
                  value={bookingCarId}
                  onChange={(e) => setBookingCarId(e.target.value)}
                >
                  <option value="">-- Choose a Car --</option>
                  {carsData.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-4 mb-3">
                <label className="booking-label">Preferred Date</label>
                <input
                  type="date"
                  className="form-control booking-input"
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                />
              </div>
            </div>
            <button className="btn btn-gold" onClick={addBooking}>Book Test Drive</button>
          </div>

          {/* Bookings List */}
          <div className="mt-4">
            <h5 className="section-heading">📋 My Bookings ({bookings.length})</h5>

            {bookings.length === 0 ? (
              <p className="empty-state">No bookings yet. Schedule your first test drive!</p>
            ) : (
              <div className="row">
                {bookings.map(b => (
                  <div className="col-md-6 mb-3" key={b.id}>
                    <div className="booking-card">
                      <div className="booking-info">
                        <span className="booking-icon">🔑</span>
                        <div>
                          <p className="booking-name">{b.name}</p>
                          <p className="booking-car">{b.carName}</p>
                          <p className="booking-date">📅 {b.date}</p>
                        </div>
                      </div>
                      <button
                        className="btn btn-danger-sm"
                        onClick={() => deleteBooking(b.id)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default MyGarage;
