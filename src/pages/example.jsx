import axios from "axios";
import { useEffect, useState } from "react";

const Example = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);

  const getAgents = async () => {
    try {
      const response = await axios({
        method: "GET",
        url: "https://realty-in-us.p.rapidapi.com/agents/v2/list",
        params: {
          postal_code: "11234",
          offset: "0",
          limit: "20",
          sort: "RELEVANT_AGENTS",
        },
        headers: {
          "x-rapidapi-key": "YOUR_API_KEY",
          "x-rapidapi-host": "realty-in-us.p.rapidapi.com",
        },
      });

      if (response.status === 200) {
        setAgents(response.data.data.search_agents.agents);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAgents();
  }, []);

  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-5">
        🏡 Real Estate Agents
      </h2>

      {loading && (
        <p className="text-center">Loading agents...</p>
      )}

      <div className="row g-4">
        {agents.map((agent) => (
          <div key={agent.id} className="col-xl-3 col-lg-4 col-md-6">
            <div className="card agent-card h-100 border-0 shadow-sm">

              {/* Avatar */}
              <div className="card-body text-center">
                <div className="avatar mb-3">
                  {agent.avatar?.initials || "NA"}
                </div>

                {/* Name */}
                <h5 className="fw-semibold">
                  {agent.full_name || "No Name"}
                </h5>

                {/* Broker */}
                <p className="text-muted small mb-1">
                  {agent.broker?.name}
                </p>

                {/* City */}
                <p className="text-muted small">
                  📍 {agent.city}
                </p>
              </div>

              {/* Button */}
              <div className="card-footer bg-transparent border-0 text-center pb-4">
                <a
                  href={`/detailsAgent/${agent.id}`}
                  className="btn btn-primary btn-sm rounded-pill px-4"
                >
                  View Profile
                </a>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Example;
