import { useEffect, useState } from "react";
import {
  Ticket,
  CalendarDays,
  MapPin,
  IndianRupee,
  Clock,
  ArrowLeft,
  XCircle,
  RefreshCw,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import API from "../services/api";

const MyBookings = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Fetch My Bookings
  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/bookings/me");

      setBookings(response.data.bookings || []);
    } catch (err) {
      console.error("Fetch Bookings Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load your bookings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Cancel Booking
  const handleCancel = async (bookingId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    try {
      setCancelling(bookingId);
      setMessage("");
      setError("");

      const response = await API.post(
        `/bookings/${bookingId}/cancel`
      );

      setMessage(
        response.data.message || "Booking cancelled successfully."
      );

      await fetchBookings();
    } catch (err) {
      console.error("Cancel Booking Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to cancel booking."
      );
    } finally {
      setCancelling("");
    }
  };

  // Format Date
  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Format Time
  const formatTime = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Statistics
  const totalBookings = bookings.length;

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === "confirmed"
  ).length;

  const cancelledBookings = bookings.filter(
    (booking) => booking.status === "cancelled"
  ).length;

  const totalTickets = bookings.reduce(
    (total, booking) =>
      total + Number(booking.ticketCount || 0),
    0
  );

  return (
    <div className="my-bookings">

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

        .my-bookings {
          min-height: 100vh;
          padding: 35px 7%;
          background:
            radial-gradient(circle at top left, #172554 0%, transparent 35%),
            #080d1a;
        }

        .top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
        }

        .back-btn {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 11px 16px;
          border-radius: 10px;
          border: 1px solid #334155;
          background: #111827;
          color: white;
          cursor: pointer;
        }

        .back-btn:hover {
          background: #1e293b;
        }

        .page-title {
          font-size: 30px;
          margin-bottom: 10px;
        }

        .page-subtitle {
          color: #94a3b8;
          margin-bottom: 30px;
          font-size: 14px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 35px;
        }

        .stat-box {
          background: #111827;
          border: 1px solid #263449;
          border-radius: 16px;
          padding: 23px;
        }

        .stat-box h2 {
          font-size: 27px;
          margin: 12px 0 7px;
        }

        .stat-box p {
          color: #94a3b8;
          font-size: 13px;
          margin: 0;
        }

        .stat-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 43px;
          height: 43px;
          background: #312e81;
          color: #a5b4fc;
          border-radius: 12px;
        }

        .booking-heading {
          font-size: 21px;
          margin-bottom: 20px;
        }

        .booking-list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .booking-card {
          background: #111827;
          border: 1px solid #263449;
          border-radius: 17px;
          padding: 24px;
          transition: 0.2s;
        }

        .booking-card:hover {
          border-color: #6366f1;
          transform: translateY(-3px);
        }

        .booking-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
          gap: 10px;
        }

        .booking-label {
          color: #a5b4fc;
          background: #312e81;
          padding: 7px 11px;
          border-radius: 20px;
          font-size: 11px;
        }

        .status {
          padding: 7px 11px;
          border-radius: 20px;
          font-size: 11px;
          text-transform: capitalize;
        }

        .confirmed {
          background: #064e3b;
          color: #6ee7b7;
        }

        .cancelled {
          background: #7f1d1d;
          color: #fecaca;
        }

        .booking-card h3 {
          font-size: 20px;
          margin: 0 0 20px;
        }

        .booking-info {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #94a3b8;
          font-size: 13px;
          margin-bottom: 14px;
        }

        .booking-info svg {
          color: #818cf8;
        }

        .booking-details {
          border-top: 1px solid #263449;
          border-bottom: 1px solid #263449;
          padding: 17px 0;
          margin-top: 20px;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
          font-size: 13px;
        }

        .detail-row:last-child {
          margin-bottom: 0;
        }

        .detail-label {
          color: #94a3b8;
        }

        .detail-value {
          color: white;
          font-weight: 600;
        }

        .amount {
          color: #34d399;
          font-size: 17px;
        }

        .cancel-btn {
          width: 100%;
          margin-top: 20px;
          padding: 12px;
          border: 1px solid #991b1b;
          background: #450a0a;
          color: #fca5a5;
          border-radius: 10px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-weight: 600;
        }

        .cancel-btn:hover {
          background: #7f1d1d;
        }

        .cancel-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .message {
          padding: 14px 17px;
          border-radius: 10px;
          margin-bottom: 20px;
          font-size: 13px;
        }

        .success-message {
          background: #064e3b;
          color: #a7f3d0;
          border: 1px solid #059669;
        }

        .error-message {
          background: #7f1d1d;
          color: #fecaca;
          border: 1px solid #dc2626;
        }

        .empty-state {
          text-align: center;
          background: #111827;
          border: 1px solid #263449;
          border-radius: 17px;
          padding: 65px 20px;
          color: #94a3b8;
          grid-column: 1 / -1;
        }

        .empty-state svg {
          color: #818cf8;
          margin-bottom: 15px;
        }

        .loading {
          text-align: center;
          padding: 60px;
          color: #94a3b8;
        }

        @media (max-width: 750px) {
          .my-bookings {
            padding: 25px 4%;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .booking-list {
            grid-template-columns: 1fr;
          }

          .page-title {
            font-size: 25px;
          }
        }
      `}</style>

      {/* Header */}
      <div className="top-bar">
        <div>
          <h1 className="page-title">My Bookings</h1>
          <p className="page-subtitle">
            Manage your event tickets and reservations.
          </p>
        </div>

        <button
          className="back-btn"
          onClick={() => navigate("/events")}
        >
          <ArrowLeft size={17} />
          Back to Events
        </button>
      </div>

      {/* Statistics */}
      <div className="stats-grid">

        <div className="stat-box">
          <div className="stat-icon">
            <Ticket size={21} />
          </div>
          <h2>{totalBookings}</h2>
          <p>Total Bookings</p>
        </div>

        <div className="stat-box">
          <div className="stat-icon">
            <CheckCircle size={21} />
          </div>
          <h2>{confirmedBookings}</h2>
          <p>Confirmed Bookings</p>
        </div>

        <div className="stat-box">
          <div className="stat-icon">
            <XCircle size={21} />
          </div>
          <h2>{cancelledBookings}</h2>
          <p>Cancelled Bookings</p>
        </div>

      </div>

      <h2 className="booking-heading">
        Your Booking History ({totalTickets} Tickets)
      </h2>

      {/* Messages */}
      {message && (
        <div className="message success-message">
          <CheckCircle
            size={16}
            style={{ verticalAlign: "middle", marginRight: 8 }}
          />
          {message}
        </div>
      )}

      {error && (
        <div className="message error-message">
          <AlertCircle
            size={16}
            style={{ verticalAlign: "middle", marginRight: 8 }}
          />
          {error}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="loading">
          <RefreshCw
            size={25}
            style={{ marginBottom: 12 }}
          />
          <p>Loading your bookings...</p>
        </div>
      )}

      {/* Booking List */}
      {!loading && !error && (
        <div className="booking-list">

          {bookings.length === 0 ? (
            <div className="empty-state">
              <Ticket size={45} />

              <h3>No Bookings Yet</h3>

              <p>
                You haven't booked any events. Explore events
                and book your tickets!
              </p>

              <button
                className="back-btn"
                style={{ margin: "20px auto 0" }}
                onClick={() => navigate("/events")}
              >
                Explore Events
              </button>
            </div>
          ) : (
            bookings.map((booking) => {
              const event = booking.event;
              const isConfirmed = booking.status === "confirmed";

              return (
                <div className="booking-card" key={booking._id}>

                  <div className="booking-top">
                    <span className="booking-label">
                      <Ticket
                        size={12}
                        style={{
                          verticalAlign: "middle",
                          marginRight: 5,
                        }}
                      />
                      Event Booking
                    </span>

                    <span
                      className={`status ${
                        isConfirmed ? "confirmed" : "cancelled"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <h3>
                    {event?.name || "Event details unavailable"}
                  </h3>

                  <div className="booking-info">
                    <MapPin size={16} />
                    {event?.venue || "Venue unavailable"}
                  </div>

                  <div className="booking-info">
                    <CalendarDays size={16} />
                    {formatDate(event?.date)}
                  </div>

                  <div className="booking-info">
                    <Clock size={16} />
                    {formatTime(event?.date)}
                  </div>

                  <div className="booking-details">

                    <div className="detail-row">
                      <span className="detail-label">
                        Booking ID
                      </span>

                      <span className="detail-value">
                        {booking._id.slice(-8).toUpperCase()}
                      </span>
                    </div>

                    <div className="detail-row">
                      <span className="detail-label">
                        Tickets
                      </span>

                      <span className="detail-value">
                        {booking.ticketCount}
                      </span>
                    </div>

                    <div className="detail-row">
                      <span className="detail-label">
                        Total Amount
                      </span>

                      <span className="detail-value amount">
                        ₹{booking.totalAmount}
                      </span>
                    </div>

                    <div className="detail-row">
                      <span className="detail-label">
                        Booking Date
                      </span>

                      <span className="detail-value">
                        {formatDate(booking.bookingDate)}
                      </span>
                    </div>

                  </div>

                  {isConfirmed && (
                    <button
                      className="cancel-btn"
                      onClick={() => handleCancel(booking._id)}
                      disabled={cancelling === booking._id}
                    >
                      <XCircle size={17} />

                      {cancelling === booking._id
                        ? "Cancelling..."
                        : "Cancel Booking"}
                    </button>
                  )}

                </div>
              );
            })
          )}

        </div>
      )}

    </div>
  );
};

export default MyBookings;