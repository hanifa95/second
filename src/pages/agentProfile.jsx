import axios from "axios";
import { useEffect, useState } from "react";

const AgentProfile = () => {
  const [agents, setAgents] = useState(null);

  const getAgents = async () => {
    const responce = await axios({
      method: "GET",
      url: "https://realty-in-us.p.rapidapi.com/agents/get-profile",
      params: {
        advertiser_id: "1633379",
        nrds_id: "150577018",
      },
      headers: {
        "x-rapidapi-key": "63badcced2msh17a9198c3878be3p15b6a0jsnb81acb032f80",
        "x-rapidapi-host": "realty-in-us.p.rapidapi.com",
        "Content-Type": "application/json",
      },
    });
    console.log(responce.data);
    if (responce.status == 200) {
      setAgents(responce.data);
    }
  };
  useEffect(() => {
    getAgents();
  }, []);

  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-5 text-success">
        👤 Agent Profile
      </h2>

      {agents != null && (
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              {/* Header */}
              <div className="bg-success text-white text-center p-4">
                <div
                  className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle bg-white text-success fw-bold"
                  style={{ width: "80px", height: "80px", fontSize: "26px" }}
                >
                  {agents.profile_name?.charAt(0) || "A"}
                </div>
                <h4 className="fw-bold mb-0">{agents.profile_name}</h4>
                <small>{agents.role}</small>
              </div>

              {/* Body */}
              <div className="card-body p-4">
                <div className="mb-3">
                  <p className="text-muted small mb-1">Agent ID</p>
                  <p className="fw-semibold mb-0">{agents.id}</p>
                </div>

                <div className="mb-3">
                  <p className="text-muted small mb-1">Description</p>
                  <p className="mb-0">
                    {agents.profile_description || "No description available"}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="bg-light text-center p-3">
                <span className="badge bg-success-subtle text-success px-3 py-2 rounded-pill">
                  Active Agent
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgentProfile;
