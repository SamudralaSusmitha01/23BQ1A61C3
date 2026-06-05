import { useEffect, useState } from "react";
import { getNotifications } from "./api";

const priorityMap = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

function App() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🔴 Replace with your real token
  const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyM2JhMWE2MWMzQHZ2aXQubmV0IiwiZXhwIjoxNzgwNjQxOTEyLCJpYXQiOjE3ODA2NDEwMTIsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJkMGUwM2I4OS02YmI1LTQyMzQtODZlZS0wMDQ4MGQ2NWExZGQiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJzdXNtaXRoYSBzYW11ZHJhbGEiLCJzdWIiOiI3ZWQ5Y2U1Ny0yMjIwLTRlODItOTRhNi0yMTcxZDRiMDcyOTEifSwiZW1haWwiOiIyM2JhMWE2MWMzQHZ2aXQubmV0IiwibmFtZSI6InN1c21pdGhhIHNhbXVkcmFsYSIsInJvbGxObyI6IjIzYnExYTYxYzMiLCJhY2Nlc3NDb2RlIjoiUVFkRVl5IiwiY2xpZW50SUQiOiI3ZWQ5Y2U1Ny0yMjIwLTRlODItOTRhNi0yMTcxZDRiMDcyOTEiLCJjbGllbnRTZWNyZXQiOiJXUFpyZk5BdkNlVVRZS1ZZIn0.ObNA1n2SjY5ywY3rYI73G3YHXls-N8R9LdKe1-mh5j0";

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        const data = await getNotifications(token);

        const sorted = data.sort((a, b) => {
          const typeDiff =
            priorityMap[b.Type] - priorityMap[a.Type];

          if (typeDiff !== 0) return typeDiff;

          return new Date(b.Timestamp) - new Date(a.Timestamp);
        });

        setNotifications(sorted.slice(0, 10));
      } catch (err) {
        console.log(err);
        setError("Failed to load notifications");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Loading notifications...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "20px", color: "red" }}>
        <h2>{error}</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Top 10 Notifications</h1>

      {notifications.map((item, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ccc",
            margin: "10px 0",
            padding: "10px",
            borderRadius: "8px",
            background: "#f9f9f9",
          }}
        >
          <h3>{item.Type}</h3>
          <p>{item.Message}</p>
          <small>{item.Timestamp}</small>
        </div>
      ))}
    </div>
  );
}

export default App;