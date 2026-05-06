import React, { useState } from "react";
import {
  Search,
  User,
  Star,
  Calendar,
  Wallet,
  BookOpen,
  LogOut,
} from "lucide-react";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard");
  const [credits, setCredits] = useState(8);
  const [booked, setBooked] = useState(false);

  const skills = [
    {
      id: 1,
      title: "Python Programming",
      teacher: "Alex",
      category: "Coding",
      rating: 4.8,
      cost: 2,
    },
    {
      id: 2,
      title: "Graphic Design Basics",
      teacher: "Maya",
      category: "Design",
      rating: 4.6,
      cost: 2,
    },
    {
      id: 3,
      title: "French Conversation",
      teacher: "Lucas",
      category: "Languages",
      rating: 4.7,
      cost: 1,
    },
    {
      id: 4,
      title: "Math Exam Help",
      teacher: "Sara",
      category: "Academic",
      rating: 4.9,
      cost: 2,
    },
  ];

  const bookSession = () => {
    if (credits >= 2) {
      setCredits(credits - 2);
      setBooked(true);
    }
  };

  // LOGIN PAGE
  if (!loggedIn) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#f1f5f9",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: "Arial",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "40px",
            borderRadius: "20px",
            width: "350px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          }}
        >
          <h1
            style={{
              textAlign: "center",
              color: "#1d4ed8",
              marginBottom: "10px",
            }}
          >
            SkillSwap
          </h1>

          <p
            style={{
              textAlign: "center",
              color: "gray",
              marginBottom: "30px",
            }}
          >
            Peer-to-peer skill exchange
          </p>

          <input
            placeholder="Email"
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              borderRadius: "10px",
              border: "1px solid #ccc",
            }}
          />

          <input
            type="password"
            placeholder="Password"
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "20px",
              borderRadius: "10px",
              border: "1px solid #ccc",
            }}
          />

          <button
            onClick={() => setLoggedIn(true)}
            style={{
              width: "100%",
              padding: "12px",
              background: "#1d4ed8",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Login / Register
          </button>
        </div>
      </div>
    );
  }

  // MAIN WEBSITE
  return (
    <div style={{ fontFamily: "Arial", background: "#f1f5f9" }}>
      {/* HEADER */}
      <div
        style={{
          background: "white",
          padding: "15px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        }}
      >
        <h1 style={{ color: "#1d4ed8" }}>SkillSwap</h1>

        <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <div
            style={{
              background: "#dcfce7",
              color: "#15803d",
              padding: "10px 15px",
              borderRadius: "10px",
              display: "flex",
              gap: "8px",
              alignItems: "center",
            }}
          >
            <Wallet size={18} />
            {credits} Credits
          </div>

          <button
            onClick={() => setLoggedIn(false)}
            style={{
              border: "none",
              background: "transparent",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "5px",
            }}
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      <div style={{ display: "flex" }}>
        {/* SIDEBAR */}
        <div
          style={{
            width: "220px",
            background: "white",
            minHeight: "100vh",
            padding: "20px",
          }}
        >
          {["dashboard", "skills", "booking", "profile"].map((item) => (
            <button
              key={item}
              onClick={() => setPage(item)}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "10px",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                background:
                  page === item ? "#1d4ed8" : "rgba(0,0,0,0.05)",
                color: page === item ? "white" : "black",
                textTransform: "capitalize",
              }}
            >
              {item}
            </button>
          ))}
        </div>

        {/* CONTENT */}
        <div style={{ flex: 1, padding: "30px" }}>
          {/* DASHBOARD */}
          {page === "dashboard" && (
            <div>
              <h2>Dashboard</h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3,1fr)",
                  gap: "20px",
                  marginTop: "20px",
                }}
              >
                <div
                  style={{
                    background: "white",
                    padding: "20px",
                    borderRadius: "15px",
                  }}
                >
                  <BookOpen color="#1d4ed8" />
                  <h3>4 Skills</h3>
                  <p>Available skills</p>
                </div>

                <div
                  style={{
                    background: "white",
                    padding: "20px",
                    borderRadius: "15px",
                  }}
                >
                  <Calendar color="#1d4ed8" />
                  <h3>{booked ? 1 : 0} Sessions</h3>
                  <p>Booked sessions</p>
                </div>

                <div
                  style={{
                    background: "white",
                    padding: "20px",
                    borderRadius: "15px",
                  }}
                >
                  <Star color="#1d4ed8" />
                  <h3>4.8 Rating</h3>
                  <p>User rating</p>
                </div>
              </div>
            </div>
          )}

          {/* SKILLS */}
          {page === "skills" && (
            <div>
              <h2>Browse Skills</h2>

              <div
                style={{
                  background: "white",
                  padding: "15px",
                  borderRadius: "15px",
                  marginTop: "20px",
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <Search size={20} />
                <input
                  placeholder="Search skills..."
                  style={{
                    border: "none",
                    outline: "none",
                    width: "100%",
                  }}
                />
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2,1fr)",
                  gap: "20px",
                }}
              >
                {skills.map((skill) => (
                  <div
                    key={skill.id}
                    style={{
                      background: "white",
                      padding: "20px",
                      borderRadius: "15px",
                    }}
                  >
                    <h3>{skill.title}</h3>
                    <p>Teacher: {skill.teacher}</p>
                    <p>Category: {skill.category}</p>
                    <p>⭐ {skill.rating}</p>

                    <button
                      onClick={() => setPage("booking")}
                      style={{
                        marginTop: "15px",
                        padding: "10px 15px",
                        background: "#1d4ed8",
                        color: "white",
                        border: "none",
                        borderRadius: "10px",
                        cursor: "pointer",
                      }}
                    >
                      Book Session
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BOOKING */}
          {page === "booking" && (
            <div>
              <h2>Book Session</h2>

              <div
                style={{
                  background: "white",
                  padding: "30px",
                  borderRadius: "15px",
                  maxWidth: "500px",
                  marginTop: "20px",
                }}
              >
                <h3>Python Programming with Alex</h3>

                <p style={{ marginBottom: "20px" }}>
                  Cost: 2 credits | Duration: 1 hour
                </p>

                <input
                  type="date"
                  style={{
                    width: "100%",
                    padding: "12px",
                    marginBottom: "15px",
                    borderRadius: "10px",
                    border: "1px solid #ccc",
                  }}
                />

                <input
                  type="time"
                  style={{
                    width: "100%",
                    padding: "12px",
                    marginBottom: "20px",
                    borderRadius: "10px",
                    border: "1px solid #ccc",
                  }}
                />

                <button
                  onClick={bookSession}
                  style={{
                    padding: "12px 20px",
                    background: "#16a34a",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    cursor: "pointer",
                  }}
                >
                  Confirm Booking
                </button>

                {booked && (
                  <p
                    style={{
                      color: "#15803d",
                      marginTop: "15px",
                      fontWeight: "bold",
                    }}
                  >
                    Booking confirmed successfully.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* PROFILE */}
          {page === "profile" && (
            <div>
              <h2>User Profile</h2>

              <div
                style={{
                  background: "white",
                  padding: "30px",
                  borderRadius: "15px",
                  maxWidth: "500px",
                  marginTop: "20px",
                }}
              >
                <User size={50} color="#1d4ed8" />

                <h3 style={{ marginTop: "15px" }}>Student User</h3>

                <p>Email: student@university.edu</p>
                <p>Skills I teach: HTML, Python Basics</p>
                <p>Skills I want to learn: Design, French</p>
                <p>Credit Balance: {credits}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;