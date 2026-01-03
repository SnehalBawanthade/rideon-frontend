import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRideRequests, respondToRequest } from "../api/requests";

const DriverRequests = () => {
  const { rideId } = useParams();
  const [requests, setRequests] = useState([]);

  const load = async () => {
    const res = await getRideRequests(rideId);
    setRequests(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleAction = async (id, action) => {
    await respondToRequest(id, action);
    load();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Ride Requests 🚗</h2>

      {requests.length === 0 && <p>No requests</p>}

      {requests.map((r) => (
        <div key={r._id} style={{ marginBottom: 10 }}>
          <strong>{r.passengerId.name}</strong> — {r.status}
          <br />
          <button onClick={() => handleAction(r._id, "ACCEPT")}>Accept</button>
          <button onClick={() => handleAction(r._id, "REJECT")}>Reject</button>
        </div>
      ))}
    </div>
  );
};

export default DriverRequests;
