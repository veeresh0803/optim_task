import React, { useState } from 'react';
import './index.css';

const Home = () => {
    const [activeTab, setActiveTab] = useState('search');

    const logout = () => {
        window.location.href = '/login';
    }

    return (
        <div className="home-page">
            
            <nav className="navbar">
                <div className="navbar-brand"> IRCTC Booking</div>
                <div className="navbar-content">
                    <span className="user-info"> Welcome, User</span>
                    <button className="logout-btn" onClick={logout}>Logout</button>
                </div>
            </nav>

            <div className="container">
                <div className="tabs">
                    <button 
                        className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
                        onClick={() => setActiveTab('profile')}
                    >
                         Profile
                    </button>
                    <button 
                        className={`tab-btn ${activeTab === 'search' ? 'active' : ''}`}
                        onClick={() => setActiveTab('search')}
                    >
                         Search Trains
                    </button>
                    <button 
                        className={`tab-btn ${activeTab === 'results' ? 'active' : ''}`}
                        onClick={() => setActiveTab('results')}
                    >
                         Results
                    </button>
                    <button 
                        className={`tab-btn ${activeTab === 'passengers' ? 'active' : ''}`}
                        onClick={() => setActiveTab('passengers')}
                    >
                         Passengers
                    </button>
                    <button 
                        className={`tab-btn ${activeTab === 'payment' ? 'active' : ''}`}
                        onClick={() => setActiveTab('payment')}
                    >
                         Payment
                    </button>
                </div>

                <div className="tab-content">

                    {activeTab === 'search' && (
                        <div className="search-section">
                            <h1> Search Trains</h1>
                            <form className="search-form">
                                <div className="form-group">
                                    <label>From (Source)</label>
                                    <input type="text" placeholder="e.g., Mumbai" />
                                </div>
                                <div className="form-group">
                                    <label>To (Destination)</label>
                                    <input type="text" placeholder="e.g., Delhi" />
                                </div>
                                <div className="form-group">
                                    <label>Journey Date</label>
                                    <input type="date" />
                                </div>
                                <div className="form-group">
                                    <label>Class</label>
                                    <select>
                                        <option>General</option>
                                        <option>Sleeper</option>
                                        <option>AC3</option>
                                        <option>AC2</option>
                                        <option>AC1</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Quota</label>
                                    <select>
                                        <option>General</option>
                                        <option>Ladies</option>
                                        <option>Senior Citizen</option>
                                        <option>Tatkal</option>
                                    </select>
                                </div>
                                <button type="submit" className="search-btn">
                                     Search Trains
                                </button>
                            </form>
                        </div>
                    )}

                    {activeTab === 'results' && (
                        <div className="results-section">
                            <h2>Available Trains</h2>
                            <div className="train-card">
                                <div className="train-header">
                                    <h3>Rajdhani Express</h3>
                                    <span className="train-number">#12001</span>
                                </div>
                                <div className="route">
                                    <p className="station">Mumbai</p>
                                    <p className="time">08:00 AM</p>
                                    <span className="arrow">→</span>
                                    <p className="time">08:00 PM</p>
                                    <p className="station">Delhi</p>
                                </div>
                                <div className="train-info">
                                    <div className="info-item">
                                        <span className="label"> Available Seats</span>
                                        <span className="value">45/100</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="label"> Fare</span>
                                        <span className="value">₹2500</span>
                                    </div>
                                </div>
                                <button className="select-btn"> Select Train</button>
                            </div>
                        </div>
                    )}

                  
                    {activeTab === 'passengers' && (
                        <div className="passengers-section">
                            <h2> Add Passenger Details</h2>
                            <div className="selected-train-info">
                                <p><strong>Train:</strong> Rajdhani Express</p>
                                <p><strong>Route:</strong> Mumbai → Delhi</p>
                                <p><strong>Fare:</strong> ₹2500</p>
                            </div>

                            <form className="passenger-form">
                                <div className="form-group">
                                    <label>Passenger Name *</label>
                                    <input type="text" placeholder="Full Name" />
                                </div>
                                <div className="form-group">
                                    <label>Age *</label>
                                    <input type="number" placeholder="Age" min="1" max="120" />
                                </div>
                                <div className="form-group">
                                    <label>Gender</label>
                                    <select>
                                        <option>Male</option>
                                        <option>Female</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Berth Preference</label>
                                    <select>
                                        <option>Lower</option>
                                        <option>Middle</option>
                                        <option>Upper</option>
                                        <option>Side Lower</option>
                                        <option>Side Upper</option>
                                    </select>
                                </div>
                                <button type="submit" className="add-passenger-btn">
                                     Add Passenger
                                </button>
                            </form>

                            <div className="passengers-list">
                                <h3>Added Passengers (1)</h3>
                                <div className="passenger-card">
                                    <p><strong>Name:</strong> John Doe</p>
                                    <p><strong>Age:</strong> 30</p>
                                    <p><strong>Gender:</strong> Male</p>
                                    <p><strong>Berth Preference:</strong> Lower</p>
                                    <button className="remove-btn"> Remove</button>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'payment' && (
                        <div className="payment-section">
                            <h2>Payment Gateway</h2>

                            <div className="payment-summary">
                                <h3>Booking Summary</h3>
                                <p><strong>Train:</strong> Rajdhani Express</p>
                                <p><strong>Passengers:</strong> 1</p>
                                <p><strong>Fare per passenger:</strong> ₹2500</p>
                                <div className="total-fare">
                                    <strong>Total Amount:</strong> <span>₹2500</span>
                                </div>
                            </div>

                            <div className="payment-methods">
                                <h3>Select Payment Method</h3>
                                <label className="payment-option">
                                    <input type="radio" name="payment" defaultChecked />
                                    Debit Card
                                </label>
                                <label className="payment-option">
                                    <input type="radio" name="payment" />
                                     Credit Card
                                </label>
                                <label className="payment-option">
                                    <input type="radio" name="payment" />
                                     UPI
                                </label>
                            </div>

                            <div className="card-form">
                                <h3>Card Details</h3>
                                <div className="form-group">
                                    <label>Card Number</label>
                                    <input type="text" placeholder="1234 5678 9012 3456" maxLength="16" />
                                </div>
                                <div className="form-group">
                                    <label>Card Holder Name</label>
                                    <input type="text" placeholder="John Doe" />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Expiry Date (MM/YY)</label>
                                        <input type="text" placeholder="12/25" maxLength="5" />
                                    </div>
                                    <div className="form-group">
                                        <label>CVV</label>
                                        <input type="text" placeholder="123" maxLength="3" />
                                    </div>
                                </div>
                            </div>

                            <button className="pay-btn">Pay ₹2500</button>
                        </div>
                    )}

                    {activeTab === 'profile' && (
                        <div className="profile-section">
                            <h1>User Profile</h1>

                            <section className="profile-subsection">
                                <h2> Payment Methods</h2>
                                <div className="payment-methods-list">
                                    <div className="payment-card">
                                        <p><strong>Type:</strong> Debit Card</p>
                                        <p><strong>Card Number:</strong> ****1234</p>
                                        <p><strong>Card Holder:</strong> John Doe</p>
                                        <button className="delete-btn"> Delete</button>
                                    </div>
                                </div>
                                <button className="add-btn"> Add Payment Method</button>
                            </section>

                            <section className="profile-subsection">
                                <h2> Passenger Master List</h2>
                                <div className="passengers-list">
                                    <div className="passenger-card">
                                        <p><strong>Name:</strong> John Doe</p>
                                        <p><strong>Age:</strong> 30</p>
                                        <p><strong>Gender:</strong> Male</p>
                                        <button className="delete-btn"> Delete</button>
                                    </div>
                                </div>
                                <button className="add-btn"> Add Passenger</button>
                            </section>

                            <section className="profile-subsection">
                                <h2> My Bookings</h2>
                                <div className="bookings-list">
                                    <div className="booking-card">
                                        <p><strong>Train:</strong> Rajdhani Express</p>
                                        <p><strong>Passenger:</strong> John Doe</p>
                                        <p><strong>Route:</strong> Mumbai → Delhi</p>
                                        <p><strong>Departure:</strong> 08:00 AM</p>
                                        <p><strong>Seat:</strong> A1</p>
                                        <p><strong>Status:</strong> <span className="status">Confirmed</span></p>
                                        <button className="cancel-btn"> Cancel Booking</button>
                                    </div>
                                </div>
                            </section>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Home;