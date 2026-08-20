import { useState } from "react";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [studentView, setStudentView] = useState("home");

  const [tickets, setTickets] = useState([]);

  const [issueType, setIssueType] = useState("Plumbing");
  const [hostel, setHostel] = useState("");
  const [floor, setFloor] = useState("");
  const [room, setRoom] = useState("");
  const [description, setDescription] = useState("");
  const [urgency, setUrgency] = useState("Low");

  // =========================
  // LANDING PAGE
  // =========================

  if (!user) {
    return (
      <div className="landing-page">
        <div className="landing-grid"></div>

        <main className="landing-content">
          <div className="system-label">
            BMU / CAMPUS SYSTEM
          </div>

          <h1 className="landing-title">
            Mendly
          </h1>

          <p className="landing-subtitle">
            Campus maintenance, simplified.
          </p>

          <div className="enter-section">
            <div className="enter-label">
              ENTER AS
            </div>

            <div className="role-grid">

              <button
                className="role-card"
                onClick={() =>
                  setUser({
                    email: "student@bmu.edu.in",
                    role: "student",
                  })
                }
              >
                <span className="role-number">01</span>
                <span className="role-name">Student</span>
                <span className="role-arrow">↗</span>
              </button>

              <button
                className="role-card"
                onClick={() =>
                  setUser({
                    email: "personnel@bmu.edu.in",
                    role: "personnel",
                  })
                }
              >
                <span className="role-number">02</span>
                <span className="role-name">Personnel</span>
                <span className="role-arrow">↗</span>
              </button>

              <button
                className="role-card"
                onClick={() =>
                  setUser({
                    email: "admin@bmu.edu.in",
                    role: "admin",
                  })
                }
              >
                <span className="role-number">03</span>
                <span className="role-name">Admin</span>
                <span className="role-arrow">↗</span>
              </button>

            </div>
          </div>

          <div className="landing-footer">
            <span>MENDLY</span>
            <span>BMU</span>
            <span>2026</span>
          </div>
        </main>
      </div>
    );
  }

  // =========================
  // STUDENT
  // =========================

  if (user.role === "student") {

    // =========================
    // HELP NEEDED FORM
    // =========================

    if (studentView === "help") {

      const submitRequest = () => {
        const newTicket = {
          id: `MND-${Date.now().toString().slice(-6)}`,
          issueType: issueType,
          hostel: hostel,
          floor: floor,
          room: room,
          description: description,
          urgency: urgency,
          status: "Finding Personnel",
          reporter: user.email,
          createdAt: new Date().toISOString(),
          distance: null,
          assignedTo: null,
          rejectedBy: [],
        };

        setTickets((currentTickets) => [
          newTicket,
          ...currentTickets,
        ]);

        setStudentView("submitted");
      };

      return (
        <div className="student-page">
          <div className="landing-grid"></div>

          <main className="student-content">

            <div className="system-label">
              BMU / CAMPUS SYSTEM
            </div>

            <h1 className="student-title">
              🔧 Help Needed
            </h1>

            <p className="student-subtitle">
              Tell us what needs fixing.
            </p>

            <div className="student-divider"></div>

            <div className="maintenance-form">

              <div className="form-section">
                <span className="form-number">01</span>

                <label>ISSUE TYPE</label>

                <select
                  value={issueType}
                  onChange={(e) =>
                    setIssueType(e.target.value)
                  }
                >
                  <option>Plumbing</option>
                  <option>Electrical</option>
                  <option>Cleaning</option>
                  <option>Furniture</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="form-section">
                <span className="form-number">02</span>

                <label>LOCATION</label>

                <select
                  value={hostel}
                  onChange={(e) =>
                    setHostel(e.target.value)
                  }
                >
                  <option value="">
                    Select Hostel
                  </option>

                  <option value="Vikram Sarabhai Hostel">
                    Vikram Sarabhai Hostel
                  </option>

                  <option value="Homi Bhabha Hostel">
                    Homi Bhabha Hostel
                  </option>

                  <option value="Dr Abdul Kalam Hostel">
                    Dr Abdul Kalam Hostel
                  </option>

                  <option value="Bhagat Singh Hostel">
                    Bhagat Singh Hostel
                  </option>

                  <option value="Gargi Hostel">
                    Gargi Hostel
                  </option>

                  <option value="Kalpana Chawla Hostel">
                    Kalpana Chawla Hostel
                  </option>

                  <option value="Ratan Tata Hostel">
                    Ratan Tata Hostel
                  </option>
                </select>

                <select
                  value={floor}
                  onChange={(e) =>
                    setFloor(e.target.value)
                  }
                >
                  <option value="">
                    Select Floor
                  </option>

                  <option value="Ground Floor">
                    Ground Floor
                  </option>

                  <option value="1">
                    1st Floor
                  </option>

                  <option value="2">
                    2nd Floor
                  </option>

                  <option value="3">
                    3rd Floor
                  </option>

                  <option value="4">
                    4th Floor
                  </option>

                  <option value="5">
                    5th Floor
                  </option>

                  <option value="6">
                    6th Floor
                  </option>

                  <option value="7">
                    7th Floor
                  </option>

                  <option value="8">
                    8th Floor
                  </option>

                  <option value="9">
                    9th Floor
                  </option>

                  <option value="10">
                    10th Floor
                  </option>

                  <option value="11">
                    11th Floor
                  </option>

                  <option value="12">
                    12th Floor
                  </option>

                  <option value="13">
                    13th Floor
                  </option>
                </select>

                <input
                  type="text"
                  placeholder="Room number"
                  value={room}
                  onChange={(e) =>
                    setRoom(e.target.value)
                  }
                />
              </div>

              <div className="form-section">
                <span className="form-number">03</span>

                <label>DESCRIBE THE PROBLEM</label>

                <textarea
                  placeholder="What happened?"
                  rows="5"
                  value={description}
                  onChange={(e) =>
                    setDescription(e.target.value)
                  }
                />
              </div>

              <div className="form-section">
                <span className="form-number">04</span>

                <label>URGENCY</label>

                <select
                  value={urgency}
                  onChange={(e) =>
                    setUrgency(e.target.value)
                  }
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>

              <div className="form-actions">

                <button
                  className="primary-action"
                  onClick={submitRequest}
                >
                  Submit Request
                  <span>↗</span>
                </button>

                <button
                  className="secondary-action"
                  onClick={() =>
                    setStudentView("home")
                  }
                >
                  ← Back
                </button>

              </div>

            </div>

            <div className="landing-footer">
              <span>MENDLY</span>
              <span>BMU</span>
              <span>2026</span>
            </div>

          </main>
        </div>
      );
    }

    // =========================
    // REQUEST SUBMITTED
    // =========================

    if (studentView === "submitted") {

      const latestTicket = tickets[0];

      return (
        <div className="student-page">
          <div className="landing-grid"></div>

          <main className="student-content">

            <div className="system-label">
              BMU / CAMPUS SYSTEM
            </div>

            <div className="submitted-page">

              <div className="submitted-mark">
                ✓
              </div>

              <h1 className="student-title">
                Request Submitted
              </h1>

              <p className="student-subtitle">
                Mendly is finding the nearest available personnel.
              </p>

              <div className="student-divider"></div>

              {latestTicket && (
                <div className="ticket-card">

                  <span className="ticket-number">
                    {latestTicket.id}
                  </span>

                  <h2>
                    {latestTicket.issueType}
                  </h2>

                  <div className="ticket-details">

                    <div>
                      <span>LOCATION</span>

                      <strong>
                        {latestTicket.hostel}
                        <br />
                        Floor {latestTicket.floor}
                        {" · "}
                        Room {latestTicket.room}
                      </strong>
                    </div>

                    <div>
                      <span>URGENCY</span>

                      <strong>
                        {latestTicket.urgency}
                      </strong>
                    </div>

                    <div>
                      <span>STATUS</span>

                      <strong>
                        {latestTicket.status}
                      </strong>
                    </div>

                  </div>

                </div>
              )}

              <button
                className="secondary-action"
                onClick={() =>
                  setStudentView("home")
                }
              >
                ← Back to Dashboard
              </button>

            </div>

            <div className="landing-footer">
              <span>MENDLY</span>
              <span>BMU</span>
              <span>2026</span>
            </div>

          </main>
        </div>
      );
    }

    // =========================
    // STUDENT HOME
    // =========================

    return (
      <div className="student-page">
        <div className="landing-grid"></div>

        <main className="student-content">

          <div className="system-label">
            BMU / CAMPUS SYSTEM
          </div>

          <h1 className="student-title dashboard-title">
            Student
          </h1>

          <p className="student-subtitle">
            Welcome to Mendly, {user.email}
          </p>

          <div className="student-divider"></div>

          <div className="enter-section">

            <div className="enter-label">
              WHAT DO YOU NEED?
            </div>

            <div className="student-action-grid">

              <button
                className="student-action-card"
                onClick={() =>
                  setStudentView("help")
                }
              >
                <span className="role-number">
                  01
                </span>

                <span className="role-name">
                  🔧 Help Needed
                </span>

                <span className="role-arrow">
                  ↗
                </span>
              </button>

              <button
                className="student-action-card"
                onClick={() =>
                  alert("Mess QR coming next")
                }
              >
                <span className="role-number">
                  02
                </span>

                <span className="role-name">
                  🍽 Mess QR
                </span>

                <span className="role-arrow">
                  ↗
                </span>
              </button>

              <button
                className="student-action-card"
                onClick={() =>
                  alert("Shuttle coming next")
                }
              >
                <span className="role-number">
                  03
                </span>

                <span className="role-name">
                  🚌 Shuttle
                </span>

                <span className="role-arrow">
                  ↗
                </span>
              </button>

            </div>

          </div>

          <button
            className="student-back-button"
            onClick={() => setUser(null)}
          >
            ← Back to Mendly
          </button>

          <div className="landing-footer">
            <span>MENDLY</span>
            <span>BMU</span>
            <span>2026</span>
          </div>

        </main>
      </div>
    );
  }

  // =========================
  // PERSONNEL
  // =========================

  if (user.role === "personnel") {

    const availableTickets = tickets.filter(
      (ticket) =>
        ticket.status === "Finding Personnel" &&
        !(ticket.rejectedBy || []).includes(user.email)
    );

    // ACCEPT REQUEST
    const acceptTicket = (ticketId) => {
      setTickets((currentTickets) =>
        currentTickets.map((ticket) =>
          ticket.id === ticketId
            ? {
              ...ticket,
              status: "Personnel Assigned",
              assignedTo: user.email,
            }
            : ticket
        )
      );
    };

    // REJECT REQUEST
    const rejectTicket = (ticketId) => {
      setTickets((currentTickets) =>
        currentTickets.map((ticket) =>
          ticket.id === ticketId
            ? {
              ...ticket,
              rejectedBy: [
                ...(ticket.rejectedBy || []),
                user.email,
              ],
            }
            : ticket
        )
      );
    };

    return (
      <div className="personnel-page">
        <div className="landing-grid"></div>

        <main className="personnel-content">

          <div className="system-label">
            BMU / CAMPUS SYSTEM
          </div>

          <h1 className="personnel-title">
            Personnel
          </h1>

          <p className="personnel-subtitle">
            AVAILABLE FOR CAMPUS MAINTENANCE
          </p>

          <div className="personnel-divider"></div>

          <div className="personnel-section-label">
            NEARBY REQUESTS
          </div>

          {availableTickets.length === 0 ? (

            <div className="personnel-empty">

              <span className="personnel-empty-number">
                00
              </span>

              <h2>
                No active requests
              </h2>

              <p>
                New maintenance requests will appear here.
              </p>

            </div>

          ) : (

            <div className="personnel-ticket-list">

              {availableTickets.map((ticket, index) => (

                <div
                  className="personnel-ticket"
                  key={ticket.id}
                >

                  <div className="personnel-ticket-top">

                    <span className="role-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="personnel-distance">
                      NEARBY
                    </span>

                  </div>

                  <div className="personnel-ticket-title">
                    {ticket.issueType}
                  </div>

                  <div className="personnel-ticket-id">
                    {ticket.id}
                  </div>

                  <div className="personnel-ticket-info">

                    <div>
                      <span>LOCATION</span>

                      <strong>
                        {ticket.hostel}
                      </strong>

                      <small>
                        Floor {ticket.floor} · Room {ticket.room}
                      </small>
                    </div>

                    <div>
                      <span>URGENCY</span>

                      <strong>
                        {ticket.urgency}
                      </strong>
                    </div>

                    <div>
                      <span>REQUESTED BY</span>

                      <strong>
                        Student
                      </strong>
                    </div>

                  </div>

                  <div className="personnel-ticket-description">
                    {ticket.description || "No description provided."}
                  </div>

                  {/* ONLY TWO BUTTONS */}
                  <div className="personnel-actions">

                    <button
                      className="personnel-reject-button"
                      onClick={() =>
                        rejectTicket(ticket.id)
                      }
                    >
                      Reject
                    </button>

                    <button
                      className="personnel-accept-button"
                      onClick={() =>
                        acceptTicket(ticket.id)
                      }
                    >
                      Accept Request ↗
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

          <button
            className="student-back-button"
            onClick={() => setUser(null)}
          >
            ← Back to Mendly
          </button>

          <div className="landing-footer">
            <span>MENDLY</span>
            <span>BMU</span>
            <span>2026</span>
          </div>

        </main>
      </div>
    );
  }

  // =========================
  // ADMIN
  // =========================

  if (user.role === "admin") {
    const totalRequests = tickets.length;

    const findingPersonnel = tickets.filter(
      (ticket) => ticket.status === "Finding Personnel"
    ).length;

    const activeRequests = tickets.filter(
      (ticket) =>
        ticket.status === "Personnel Assigned" ||
        ticket.status === "Accepted"
    ).length;

    const resolvedRequests = tickets.filter(
      (ticket) => ticket.status === "Resolved"
    ).length;

    return (
      <div className="admin-page">

        <div className="landing-grid"></div>

        <main className="admin-content">

          <div className="system-label">
            BMU / CAMPUS SYSTEM
          </div>

          <h1 className="admin-title">
            Admin
          </h1>

          <p className="admin-subtitle">
            CAMPUS MAINTENANCE OVERVIEW
          </p>

          <div className="admin-divider"></div>

          <div className="admin-section-label">
            SYSTEM OVERVIEW
          </div>

          <div className="admin-stats-grid">

            <div className="admin-stat-card">
              <span className="admin-stat-number">
                {totalRequests}
              </span>

              <span className="admin-stat-label">
                TOTAL REQUESTS
              </span>
            </div>

            <div className="admin-stat-card">
              <span className="admin-stat-number">
                {findingPersonnel}
              </span>

              <span className="admin-stat-label">
                FINDING PERSONNEL
              </span>
            </div>

            <div className="admin-stat-card">
              <span className="admin-stat-number">
                {activeRequests}
              </span>

              <span className="admin-stat-label">
                ACTIVE
              </span>
            </div>

            <div className="admin-stat-card">
              <span className="admin-stat-number">
                {resolvedRequests}
              </span>

              <span className="admin-stat-label">
                RESOLVED
              </span>
            </div>

          </div>

          <div className="admin-section-label">
            ALL REQUESTS
          </div>

          <div className="admin-request-list">

            {tickets.length === 0 ? (

              <div className="admin-empty">
                No maintenance requests yet.
              </div>

            ) : (

              tickets.map((ticket) => (

                <div
                  className="admin-request-card"
                  key={ticket.id}
                >

                  <div className="admin-request-top">

                    <div>

                      <span className="admin-ticket-id">
                        {ticket.id}
                      </span>

                      <h2>
                        {ticket.issueType}
                      </h2>

                    </div>

                    <span className="admin-status">
                      {ticket.status}
                    </span>

                  </div>

                  <div className="admin-request-info">

                    <div>
                      <span>LOCATION</span>

                      <strong>
                        {ticket.hostel}
                      </strong>

                      <small>
                        Floor {ticket.floor} · Room {ticket.room}
                      </small>
                    </div>

                    <div>
                      <span>URGENCY</span>

                      <strong>
                        {ticket.urgency}
                      </strong>
                    </div>

                    <div>
                      <span>ASSIGNED TO</span>

                      <strong>
                        {ticket.assignedTo || "Unassigned"}
                      </strong>
                    </div>

                  </div>

                  {ticket.description && (
                    <div className="admin-description">
                      {ticket.description}
                    </div>
                  )}

                </div>

              ))

            )}

          </div>

          <button
            className="admin-back-button"
            onClick={() => setUser(null)}
          >
            ← Back to Mendly
          </button>

          <div className="landing-footer">
            <span>MENDLY</span>
            <span>BMU</span>
            <span>2026</span>
          </div>

        </main>

      </div>
    );
  }
  return null;
}

export default App;