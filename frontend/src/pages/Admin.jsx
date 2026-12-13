import { useEffect, useState } from "react";
import {
  Ticket,
  CalendarDays,
  Plus,
  Search,
  RefreshCw,
  Edit,
  Trash2,
  LogOut,
  MapPin,
  IndianRupee,
  X,
  Save,
  LayoutDashboard,
  Users,
  ArrowLeft,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const styles = {
  page: {
    minHeight: "100vh",
    background: "radial-gradient(circle at top left, #172554 0%, #080d19 40%)",
    color: "#f8fafc",
    fontFamily: "Arial, sans-serif",
    padding: "25px 6%",
  },
  card: {
    background: "#111827",
    border: "1px solid #253047",
    borderRadius: "17px",
    padding: "23px",
  },
  button: {
    border: "none",
    borderRadius: "10px",
    padding: "12px 18px",
    background: "linear-gradient(135deg, #4f46e5, #0891b2)",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
  },
  input: {
    width: "100%",
    padding: "13px 15px",
    background: "#080d19",
    border: "1px solid #334155",
    borderRadius: "10px",
    color: "#f8fafc",
    outline: "none",
    marginTop: "8px",
  },
};

export default function Admin() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    eventCode: "",
    name: "",
    venue: "",
    category: "",
    date: "",
    ticketPrice: "",
    seatsAvailable: "",
  });

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await API.get("/events");

      setEvents(
        Array.isArray(response.data)
          ? response.data
          : response.data.events || []
      );
    } catch (error) {
      alert(error.response?.data?.message || "Unable to load events");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const resetForm = () => {
    setForm({
      eventCode: "",
      name: "",
      venue: "",
      category: "",
      date: "",
      ticketPrice: "",
      seatsAvailable: "",
    });

    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...form,
        ticketPrice: Number(form.ticketPrice),
        seatsAvailable: Number(form.seatsAvailable),
        date: new Date(form.date).toISOString(),
      };

      if (editingId) {
        await API.put(`/events/${editingId}`, payload);
        alert("Event updated successfully!");
      } else {
        await API.post("/events", payload);
        alert("Event created successfully!");
      }

      resetForm();
      fetchEvents();
    } catch (error) {
      alert(error.response?.data?.message || "Operation failed");
    }
  };

  const handleEdit = (event) => {
    setForm({
      eventCode: event.eventCode || "",
      name: event.name || "",
      venue: event.venue || "",
      category: event.category || "",
      date: new Date(event.date).toISOString().slice(0, 16),
      ticketPrice: event.ticketPrice,
      seatsAvailable: event.seatsAvailable,
    });

    setEditingId(event._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this event?")) return;

    try {
      await API.delete(`/events/${id}`);
      alert("Event deleted successfully!");
      fetchEvents();
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  const handleAddSeats = async (id) => {
    const seats = window.prompt("Enter additional seats:");

    if (seats === null) return;

    if (!Number.isInteger(Number(seats)) || Number(seats) <= 0) {
      alert("Enter a valid positive number");
      return;
    }

    try {
      await API.post(`/events/${id}/add-seats`, {
        seats: Number(seats),
      });

      alert("Seats added successfully!");
      fetchEvents();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to add seats");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const filteredEvents = events.filter((event) =>
    `${event.name} ${event.venue} ${event.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const upcomingEvents = events.filter(
    (event) => new Date(event.date) > new Date()
  ).length;

  const totalSeats = events.reduce(
    (sum, event) => sum + Number(event.seatsAvailable || 0),
    0
  );

  const stats = [
    {
      title: "Total Events",
      value: events.length,
      icon: CalendarDays,
      color: "#818cf8",
    },
    {
      title: "Upcoming Events",
      value: upcomingEvents,
      icon: LayoutDashboard,
      color: "#c084fc",
    },
    {
      title: "Available Seats",
      value: totalSeats,
      icon: Ticket,
      color: "#4ade80",
    },
  ];

  return (
    <div style={styles.page}>

      {/* Navbar */}
      <nav style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "18px",
        marginBottom: "45px",
      }}>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            background: "linear-gradient(135deg,#6366f1,#06b6d4)",
            padding: "12px",
            borderRadius: "13px",
          }}>
            <Ticket size={25} color="white" />
          </div>

          <div>
            <h2 style={{ fontSize: "23px", fontWeight: "bold" }}>
              Event<span style={{ color: "#818cf8" }}>ify</span>
            </h2>
            <p style={{ color: "#94a3b8", fontSize: "12px" }}>
              Administration Panel
            </p>
          </div>
        </div>

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          flexWrap: "wrap",
        }}>
          <span style={{ color: "#cbd5e1", fontSize: "14px" }}>
            Welcome, {user?.name || "Admin"}
          </span>

          <button
            onClick={() => navigate("/events")}
            style={{
              ...styles.button,
              background: "#1e293b",
              border: "1px solid #334155",
            }}
          >
            <ArrowLeft size={15} style={{ verticalAlign: "middle" }} /> User Dashboard
          </button>

          <button
            onClick={handleLogout}
            style={{
              ...styles.button,
              background: "#7f1d1d",
            }}
          >
            <LogOut size={15} style={{ verticalAlign: "middle" }} /> Logout
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        background: "linear-gradient(120deg,#312e81,#164e63,#4338ca)",
        borderRadius: "22px",
        padding: "40px",
        marginBottom: "30px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{ position: "relative", zIndex: 1 }}>
          <p style={{
            color: "#c7d2fe",
            fontSize: "13px",
            fontWeight: "bold",
            letterSpacing: "2px",
            marginBottom: "12px",
          }}>
            ADMINISTRATION
          </p>

          <h1 style={{
            fontSize: "clamp(27px,4vw,38px)",
            fontWeight: "bold",
            marginBottom: "12px",
          }}>
            Admin Dashboard
          </h1>

          <p style={{ color: "#dbeafe", fontSize: "15px" }}>
            Manage events, monitor availability and organize bookings.
          </p>
        </div>

        <Ticket
          size={150}
          color="#ffffff"
          style={{
            position: "absolute",
            right: "40px",
            top: "20px",
            opacity: 0.09,
          }}
        />
      </section>

      {/* Stats */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
        gap: "20px",
        marginBottom: "35px",
      }}>
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              style={styles.card}
            >
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}>
                <div>
                  <p style={{ color: "#94a3b8", fontSize: "14px" }}>
                    {stat.title}
                  </p>

                  <h2 style={{
                    fontSize: "32px",
                    fontWeight: "bold",
                    marginTop: "12px",
                  }}>
                    {stat.value}
                  </h2>
                </div>

                <div style={{
                  background: "#1e293b",
                  padding: "15px",
                  borderRadius: "14px",
                  color: stat.color,
                }}>
                  <Icon size={27} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Event Management */}
      <section style={styles.card}>

        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          marginBottom: "25px",
        }}>
          <div>
            <h2 style={{ fontSize: "23px", fontWeight: "bold" }}>
              Manage Events
            </h2>

            <p style={{
              color: "#94a3b8",
              fontSize: "13px",
              marginTop: "7px",
            }}>
              Create, update and manage your events.
            </p>
          </div>

          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            style={styles.button}
          >
            <Plus size={17} style={{ verticalAlign: "middle" }} /> Create Event
          </button>
        </div>

        {/* Search */}
        <div style={{
          display: "flex",
          gap: "12px",
          marginBottom: "25px",
          flexWrap: "wrap",
        }}>
          <div style={{ position: "relative", flex: 1, minWidth: "200px" }}>
            <Search
              size={18}
              color="#64748b"
              style={{
                position: "absolute",
                left: "14px",
                top: "14px",
              }}
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events, venue or category..."
              style={{
                ...styles.input,
                paddingLeft: "42px",
                marginTop: 0,
              }}
            />
          </div>

          <button
            onClick={fetchEvents}
            style={{
              ...styles.button,
              background: "#1e293b",
              border: "1px solid #334155",
            }}
          >
            <RefreshCw size={16} style={{ verticalAlign: "middle" }} /> Refresh
          </button>
        </div>

        {/* Table */}
        <div style={{ overflowX: "auto" }}>
          <table style={{
            width: "100%",
            minWidth: "750px",
            borderCollapse: "collapse",
            textAlign: "left",
          }}>
            <thead>
              <tr style={{
                color: "#94a3b8",
                background: "#0b1220",
                fontSize: "13px",
              }}>
                {["Event Details", "Venue", "Date", "Price", "Seats", "Actions"].map((heading) => (
                  <th key={heading} style={{ padding: "17px 14px" }}>
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" style={{
                    padding: "35px",
                    textAlign: "center",
                    color: "#94a3b8",
                  }}>
                    Loading events...
                  </td>
                </tr>
              ) : filteredEvents.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{
                    padding: "35px",
                    textAlign: "center",
                    color: "#94a3b8",
                  }}>
                    No events found.
                  </td>
                </tr>
              ) : (
                filteredEvents.map((event) => (
                  <tr
                    key={event._id}
                    style={{ borderTop: "1px solid #253047" }}
                  >
                    <td style={{ padding: "18px 14px" }}>
                      <p style={{ fontWeight: "bold", fontSize: "14px" }}>
                        {event.name}
                      </p>
                      <p style={{
                        color: "#64748b",
                        fontSize: "12px",
                        marginTop: "6px",
                      }}>
                        {event.eventCode} · {event.category}
                      </p>
                    </td>

                    <td style={{
                      padding: "18px 14px",
                      color: "#cbd5e1",
                      fontSize: "13px",
                    }}>
                      <MapPin size={14} style={{
                        display: "inline",
                        marginRight: "5px",
                      }} />
                      {event.venue}
                    </td>

                    <td style={{
                      padding: "18px 14px",
                      color: "#cbd5e1",
                      fontSize: "13px",
                    }}>
                      {new Date(event.date).toLocaleDateString()}
                    </td>

                    <td style={{
                      padding: "18px 14px",
                      color: "#4ade80",
                      fontWeight: "bold",
                    }}>
                      ₹{event.ticketPrice}
                    </td>

                    <td style={{
                      padding: "18px 14px",
                      color: "#cbd5e1",
                    }}>
                      {event.seatsAvailable}
                    </td>

                    <td style={{ padding: "18px 14px" }}>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <button
                          onClick={() => handleEdit(event)}
                          title="Edit"
                          style={{
                            padding: "9px",
                            background: "#1e3a8a",
                            color: "#93c5fd",
                            border: "none",
                            borderRadius: "8px",
                            cursor: "pointer",
                          }}
                        >
                          <Edit size={16} />
                        </button>

                        <button
                          onClick={() => handleAddSeats(event._id)}
                          title="Add Seats"
                          style={{
                            padding: "9px",
                            background: "#064e3b",
                            color: "#4ade80",
                            border: "none",
                            borderRadius: "8px",
                            cursor: "pointer",
                          }}
                        >
                          <Plus size={16} />
                        </button>

                        <button
                          onClick={() => handleDelete(event._id)}
                          title="Delete"
                          style={{
                            padding: "9px",
                            background: "#7f1d1d",
                            color: "#fca5a5",
                            border: "none",
                            borderRadius: "8px",
                            cursor: "pointer",
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Create / Edit Modal */}
      {showForm && (
        <div style={{
          position: "fixed",
          inset: 0,
          zIndex: 100,
          background: "#000000bb",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
          overflowY: "auto",
        }}>
          <div style={{
            width: "100%",
            maxWidth: "650px",
            background: "#111827",
            border: "1px solid #334155",
            borderRadius: "20px",
            padding: "28px",
            margin: "auto",
          }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "25px",
            }}>
              <div>
                <h2 style={{ fontSize: "23px", fontWeight: "bold" }}>
                  {editingId ? "Edit Event" : "Create New Event"}
                </h2>
                <p style={{
                  color: "#94a3b8",
                  fontSize: "13px",
                  marginTop: "7px",
                }}>
                  Enter your event details below.
                </p>
              </div>

              <button
                onClick={resetForm}
                style={{
                  background: "#1e293b",
                  color: "white",
                  border: "none",
                  padding: "9px",
                  borderRadius: "9px",
                  cursor: "pointer",
                }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                gap: "17px",
              }}>
                {[
                  ["eventCode", "Event Code", "text"],
                  ["name", "Event Name", "text"],
                  ["venue", "Venue", "text"],
                  ["category", "Category", "text"],
                  ["ticketPrice", "Ticket Price", "number"],
                  ["seatsAvailable", "Available Seats", "number"],
                ].map(([name, label, type]) => (
                  <label key={name} style={{
                    fontSize: "13px",
                    color: "#cbd5e1",
                  }}>
                    {label}

                    <input
                      type={type}
                      name={name}
                      required
                      min={type === "number" ? "0" : undefined}
                      value={form[name]}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          [name]: e.target.value,
                        })
                      }
                      style={styles.input}
                    />
                  </label>
                ))}

                <label style={{
                  gridColumn: "1 / -1",
                  fontSize: "13px",
                  color: "#cbd5e1",
                }}>
                  Event Date & Time

                  <input
                    type="datetime-local"
                    required
                    value={form.date}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        date: e.target.value,
                      })
                    }
                    style={styles.input}
                  />
                </label>
              </div>

              <div style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "12px",
                marginTop: "27px",
              }}>
                <button
                  type="button"
                  onClick={resetForm}
                  style={{
                    ...styles.button,
                    background: "#334155",
                  }}
                >
                  Cancel
                </button>

                <button type="submit" style={styles.button}>
                  <Save size={16} style={{ verticalAlign: "middle" }} />
                  {" "}
                  {editingId ? "Update Event" : "Create Event"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}