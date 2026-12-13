import { useEffect, useState } from "react";

import {
  Ticket,
  Search,
  CalendarDays,
  MapPin,
  Users,
  IndianRupee,
  LogOut,
  RefreshCw,
  Sparkles,
  CalendarCheck,
  Clock,
  ArrowUpRight,
  ClipboardList,
  Filter,
  X,
} from "lucide-react";

import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Events = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Advanced Filters
  const [filters, setFilters] = useState({
    name: "",
    venue: "",
    category: "",
    startDate: "",
    endDate: "",
    minPrice: "",
    maxPrice: "",
  });

  const [quantities, setQuantities] = useState({});
  const [bookingLoading, setBookingLoading] = useState("");
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingError, setBookingError] = useState("");

  // Fetch and Search Events
  const fetchEvents = async (searchFilters = filters) => {
    try {
      setLoading(true);
      setError("");

      const params = {};

      Object.entries(searchFilters).forEach(([key, value]) => {
        if (value !== "") {
          params[key] = value;
        }
      });

      const response = await API.get("/events/search", {
        params,
      });

      setEvents(response.data.events || []);

    } catch (err) {
      console.error("Events Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load events. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  // Automatic Search with Debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchEvents(filters);
    }, 400);

    return () => clearTimeout(timer);
  }, [filters]);

  // Handle Filter Changes
  const handleFilterChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Clear All Filters
  const clearFilters = () => {
    setFilters({
      name: "",
      venue: "",
      category: "",
      startDate: "",
      endDate: "",
      minPrice: "",
      maxPrice: "",
    });
  };

  // Handle Ticket Quantity
  const handleQuantityChange = (eventId, value) => {
    setQuantities((prev) => ({
      ...prev,
      [eventId]: value,
    }));
  };

  // Book Tickets
  const handleBooking = async (event) => {
    const ticketCount = Number(quantities[event._id] || 1);

    setBookingMessage("");
    setBookingError("");

    if (!Number.isInteger(ticketCount) || ticketCount < 1) {
      setBookingError("Please enter a valid ticket quantity.");
      return;
    }

    if (ticketCount > Number(event.seatsAvailable)) {
      setBookingError("Not enough seats available.");
      return;
    }

    try {
      setBookingLoading(event._id);

      const response = await API.post(
        `/events/${event._id}/book`,
        { ticketCount }
      );

      setBookingMessage(
        response.data.message || "Tickets booked successfully!"
      );

      setQuantities((prev) => ({
        ...prev,
        [event._id]: 1,
      }));

      await fetchEvents(filters);

    } catch (err) {
      console.error("Booking Error:", err);

      setBookingError(
        err.response?.data?.message ||
          "Booking failed. Please try again."
      );

    } finally {
      setBookingLoading("");
    }
  };

  // Logout
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // My Bookings
  const handleMyBookings = () => {
    navigate("/my-bookings");
  };

  // Statistics
  const totalEvents = events.length;

  const availableSeats = events.reduce(
    (total, event) => total + Number(event.seatsAvailable || 0),
    0
  );

  const upcomingEvents = events.filter(
    (event) => new Date(event.date) > new Date()
  ).length;

  // Date Formatter
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="dashboard">

      <style>{`

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #080d1a;
          font-family: Arial, sans-serif;
          color: #f8fafc;
        }

        .dashboard {
          min-height: 100vh;
          background:
            radial-gradient(circle at top left, #172554 0%, transparent 35%),
            #080d1a;
          padding: 25px 6%;
        }

        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 45px;
          gap: 15px;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 23px;
          font-weight: 800;
        }

        .brand-icon {
          background: linear-gradient(135deg, #6366f1, #06b6d4);
          padding: 11px;
          border-radius: 13px;
          display: flex;
        }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .user-name {
          color: #cbd5e1;
          font-size: 14px;
        }

        .logout-btn,
        .my-bookings-btn {
          border: 1px solid #334155;
          background: #111827;
          color: white;
          padding: 11px 15px;
          border-radius: 10px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          white-space: nowrap;
        }

        .logout-btn:hover,
        .my-bookings-btn:hover {
          background: #312e81;
          border-color: #6366f1;
        }

        .hero {
          padding: 40px;
          border-radius: 22px;
          background: linear-gradient(120deg, #312e81, #164e63);
          margin-bottom: 30px;
        }

        .hero h1 {
          font-size: 34px;
          margin: 15px 0;
        }

        .hero p {
          color: #dbeafe;
          font-size: 15px;
          line-height: 1.7;
          max-width: 550px;
        }

        .hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #ffffff20;
          padding: 9px 13px;
          border-radius: 20px;
          font-size: 12px;
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 35px;
        }

        .stat-card {
          background: #111827;
          border: 1px solid #263449;
          border-radius: 17px;
          padding: 23px;
        }

        .stat-icon {
          width: 43px;
          height: 43px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #312e81;
          margin-bottom: 17px;
          color: #a5b4fc;
        }

        .stat-card h2 {
          font-size: 27px;
          margin: 0 0 7px;
        }

        .stat-card p {
          color: #94a3b8;
          margin: 0;
          font-size: 13px;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 22px;
          gap: 15px;
        }

        .section-header h2 {
          font-size: 23px;
          margin: 0 0 7px;
        }

        .section-header p {
          color: #94a3b8;
          margin: 0;
          font-size: 13px;
        }

        .filter-card {
          background: #111827;
          border: 1px solid #263449;
          padding: 24px;
          border-radius: 17px;
          margin-bottom: 30px;
        }

        .filter-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .filter-title {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 17px;
          font-weight: 700;
        }

        .clear-btn {
          background: transparent;
          color: #a5b4fc;
          border: 1px solid #4338ca;
          border-radius: 8px;
          padding: 9px 13px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .clear-btn:hover {
          background: #312e81;
        }

        .filter-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 17px;
        }

        .filter-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .filter-group label {
          color: #94a3b8;
          font-size: 12px;
          font-weight: 600;
        }

        .filter-input {
          width: 100%;
          height: 44px;
          background: #080d1a;
          border: 1px solid #334155;
          border-radius: 9px;
          color: white;
          padding: 0 12px;
          outline: none;
          font-size: 13px;
          min-width: 0;
        }

        .filter-input:focus {
          border-color: #818cf8;
          box-shadow: 0 0 0 2px #6366f130;
        }

        .filter-input::placeholder {
          color: #64748b;
        }

        .filter-input::-webkit-calendar-picker-indicator {
          filter: invert(1);
          cursor: pointer;
        }

        .events-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        .event-card {
          background: #111827;
          border: 1px solid #263449;
          border-radius: 17px;
          padding: 23px;
          transition: 0.25s;
        }

        .event-card:hover {
          transform: translateY(-5px);
          border-color: #6366f1;
          box-shadow: 0 12px 35px #00000040;
        }

        .event-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
        }

        .category {
          background: #312e81;
          color: #c7d2fe;
          padding: 7px 11px;
          border-radius: 20px;
          font-size: 11px;
        }

        .event-code {
          color: #64748b;
          font-size: 11px;
        }

        .event-card h3 {
          font-size: 19px;
          margin: 0 0 18px;
        }

        .event-info {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #94a3b8;
          font-size: 13px;
          margin-bottom: 13px;
        }

        .event-info svg {
          color: #818cf8;
          flex-shrink: 0;
        }

        .event-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid #263449;
          padding-top: 17px;
          margin-top: 18px;
        }

        .price {
          font-size: 20px;
          font-weight: 800;
          display: flex;
          align-items: center;
        }

        .price-label {
          font-size: 11px;
          color: #64748b;
          margin-top: 4px;
        }

        .seats {
          color: #34d399;
          font-size: 12px;
        }

        .quantity-label {
          display: block;
          font-size: 12px;
          color: #94a3b8;
          margin: 18px 0 8px;
        }

        .booking-controls {
          display: flex;
          gap: 10px;
        }

        .quantity-input {
          width: 75px;
          padding: 11px;
          background: #080d1a;
          border: 1px solid #334155;
          border-radius: 9px;
          color: white;
          outline: none;
        }

        .book-btn {
          flex: 1;
          border: none;
          border-radius: 9px;
          background: linear-gradient(120deg, #6366f1, #0891b2);
          color: white;
          font-weight: 700;
          cursor: pointer;
          padding: 11px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 7px;
        }

        .book-btn:hover {
          opacity: 0.9;
        }

        .book-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        .refresh-btn {
          background: #312e81;
          border: none;
          color: white;
          padding: 13px;
          border-radius: 10px;
          cursor: pointer;
        }

        .message {
          padding: 13px 16px;
          border-radius: 10px;
          margin-bottom: 20px;
          font-size: 13px;
        }

        .success {
          background: #064e3b;
          color: #a7f3d0;
          border: 1px solid #059669;
        }

        .failure {
          background: #7f1d1d;
          color: #fecaca;
          border: 1px solid #dc2626;
        }

        .empty-state {
          text-align: center;
          padding: 60px 20px;
          background: #111827;
          border-radius: 17px;
          border: 1px solid #263449;
          color: #94a3b8;
        }

        .empty-state svg {
          margin-bottom: 15px;
          color: #818cf8;
        }

        .loading {
          text-align: center;
          padding: 60px;
          color: #94a3b8;
        }

        @media (max-width: 1000px) {
          .events-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .filter-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 700px) {
          .dashboard {
            padding: 20px 4%;
          }

          .navbar {
            margin-bottom: 30px;
            align-items: flex-start;
          }

          .brand {
            font-size: 18px;
          }

          .nav-right {
            flex-wrap: wrap;
            justify-content: flex-end;
          }

          .user-name {
            display: none;
          }

          .hero {
            padding: 27px;
          }

          .hero h1 {
            font-size: 26px;
          }

          .stats {
            grid-template-columns: 1fr;
          }

          .events-grid {
            grid-template-columns: 1fr;
          }

          .filter-grid {
            grid-template-columns: 1fr;
          }

          .section-header {
            align-items: stretch;
            flex-direction: column;
          }

          .filter-heading {
            gap: 10px;
          }
        }

      `}</style>

      {/* Navbar */}

      <nav className="navbar">

        <div className="brand">
          <div className="brand-icon">
            <Ticket size={22} />
          </div>

          Eventify
        </div>

        <div className="nav-right">

          <span className="user-name">
            Welcome, {user?.name || "User"}
          </span>

          <button
            className="my-bookings-btn"
            onClick={handleMyBookings}
          >
            <ClipboardList size={16} />
            My Bookings
          </button>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            <LogOut size={16} />
            Logout
          </button>

        </div>

      </nav>

      {/* Hero Section */}

      <section className="hero">

        <div className="hero-tag">
          <Sparkles size={14} />
          Discover Amazing Experiences
        </div>

        <h1>Find Your Next Experience</h1>

        <p>
          Explore exciting events, book your tickets, and create
          unforgettable memories. Your next great experience starts here.
        </p>

      </section>

      {/* Statistics */}

      <section className="stats">

        <div className="stat-card">

          <div className="stat-icon">
            <CalendarCheck size={21} />
          </div>

          <h2>{totalEvents}</h2>
          <p>Matching Events</p>

        </div>

        <div className="stat-card">

          <div className="stat-icon">
            <CalendarDays size={21} />
          </div>

          <h2>{upcomingEvents}</h2>
          <p>Upcoming Events</p>

        </div>

        <div className="stat-card">

          <div className="stat-icon">
            <Users size={21} />
          </div>

          <h2>{availableSeats}</h2>
          <p>Available Seats</p>

        </div>

      </section>

      {/* Events Header */}

      <div className="section-header">

        <div>
          <h2>Explore Events</h2>
          <p>Discover and book your favourite events.</p>
        </div>

        <button
          className="refresh-btn"
          onClick={() => fetchEvents(filters)}
          title="Refresh events"
        >
          <RefreshCw size={17} />
        </button>

      </div>

      {/* Advanced Filters */}

      <section className="filter-card">

        <div className="filter-heading">

          <div className="filter-title">
            <Filter size={19} />
            Advanced Event Filters
          </div>

          <button
            className="clear-btn"
            onClick={clearFilters}
          >
            <X size={15} />
            Clear Filters
          </button>

        </div>

        <div className="filter-grid">

          {/* Event Name */}

          <div className="filter-group">

            <label>Event Name</label>

            <input
              className="filter-input"
              type="text"
              name="name"
              placeholder="Search event name"
              value={filters.name}
              onChange={handleFilterChange}
            />

          </div>

          {/* Venue */}

          <div className="filter-group">

            <label>Venue</label>

            <input
              className="filter-input"
              type="text"
              name="venue"
              placeholder="Enter venue"
              value={filters.venue}
              onChange={handleFilterChange}
            />

          </div>

          {/* Category */}

          <div className="filter-group">

            <label>Category</label>

            <input
              className="filter-input"
              type="text"
              name="category"
              placeholder="e.g. Music, Technology"
              value={filters.category}
              onChange={handleFilterChange}
            />

          </div>

          {/* Start Date */}

          <div className="filter-group">

            <label>Start Date</label>

            <input
              className="filter-input"
              type="date"
              name="startDate"
              value={filters.startDate}
              onChange={handleFilterChange}
            />

          </div>

          {/* End Date */}

          <div className="filter-group">

            <label>End Date</label>

            <input
              className="filter-input"
              type="date"
              name="endDate"
              min={filters.startDate || undefined}
              value={filters.endDate}
              onChange={handleFilterChange}
            />

          </div>

          {/* Minimum Price */}

          <div className="filter-group">

            <label>Minimum Price (₹)</label>

            <input
              className="filter-input"
              type="number"
              name="minPrice"
              min="0"
              placeholder="Minimum price"
              value={filters.minPrice}
              onChange={handleFilterChange}
            />

          </div>

          {/* Maximum Price */}

          <div className="filter-group">

            <label>Maximum Price (₹)</label>

            <input
              className="filter-input"
              type="number"
              name="maxPrice"
              min="0"
              placeholder="Maximum price"
              value={filters.maxPrice}
              onChange={handleFilterChange}
            />

          </div>

        </div>

      </section>

      {/* Booking Messages */}

      {bookingMessage && (
        <div className="message success">
          {bookingMessage}
        </div>
      )}

      {bookingError && (
        <div className="message failure">
          {bookingError}
        </div>
      )}

      {/* Loading */}

      {loading && (
        <div className="loading">
          Loading events...
        </div>
      )}

      {/* Error */}

      {!loading && error && (
        <div className="message failure">

          {error}

          <button
            onClick={() => fetchEvents(filters)}
            style={{
              marginLeft: "15px",
              cursor: "pointer",
              padding: "5px 10px",
            }}
          >
            Retry
          </button>

        </div>
      )}

      {/* Events Grid */}

      {!loading && !error && (

        <div className="events-grid">

          {events.length === 0 ? (

            <div
              className="empty-state"
              style={{ gridColumn: "1 / -1" }}
            >

              <Ticket size={40} />

              <h3>No Events Found</h3>

              <p>
                Try changing your filters or clearing them.
              </p>

            </div>

          ) : (

            events.map((event) => {

              const isStarted =
                new Date(event.date) <= new Date();

              const isSoldOut =
                Number(event.seatsAvailable) <= 0;

              return (

                <div
                  className="event-card"
                  key={event._id}
                >

                  <div className="event-top">

                    <span className="category">
                      {event.category || "General"}
                    </span>

                    <span className="event-code">
                      {event.eventCode}
                    </span>

                  </div>

                  <h3>{event.name}</h3>

                  <div className="event-info">
                    <MapPin size={16} />
                    {event.venue}
                  </div>

                  <div className="event-info">
                    <CalendarDays size={16} />
                    {formatDate(event.date)}
                  </div>

                  <div className="event-info">
                    <Clock size={16} />
                    {formatTime(event.date)}
                  </div>

                  <div className="event-info">
                    <Users size={16} />
                    {event.seatsAvailable} seats available
                  </div>

                  <div className="event-footer">

                    <div>

                      <div className="price">
                        <IndianRupee size={17} />
                        {event.ticketPrice}
                      </div>

                      <div className="price-label">
                        Per ticket
                      </div>

                    </div>

                    <span className="seats">
                      {isSoldOut ? "Sold Out" : "Available"}
                    </span>

                  </div>

                  <label className="quantity-label">
                    Number of Tickets
                  </label>

                  <div className="booking-controls">

                    <input
                      className="quantity-input"
                      type="number"
                      min="1"
                      max={event.seatsAvailable}
                      value={quantities[event._id] ?? 1}
                      onChange={(e) =>
                        handleQuantityChange(
                          event._id,
                          e.target.value
                        )
                      }
                      disabled={isStarted || isSoldOut}
                    />

                    <button
                      className="book-btn"
                      onClick={() => handleBooking(event)}
                      disabled={
                        isStarted ||
                        isSoldOut ||
                        bookingLoading === event._id
                      }
                    >

                      {bookingLoading === event._id
                        ? "Booking..."
                        : isStarted
                        ? "Event Started"
                        : isSoldOut
                        ? "Sold Out"
                        : "Book Tickets"}

                      {bookingLoading !== event._id && (
                        <ArrowUpRight size={16} />
                      )}

                    </button>

                  </div>

                </div>

              );

            })

          )}

        </div>

      )}

    </div>
  );
};

export default Events;