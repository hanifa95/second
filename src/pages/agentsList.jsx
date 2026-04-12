import axios from "axios";
import { useEffect, useState } from "react";

const AgentsList = () => {
  const [agents, setAgents] = useState("");

  const getAgents = async () => {
    const responce = await axios({
      method: "GET",
      url: "https://realty-in-us.p.rapidapi.com/agents/v2/list",
      params: {
        postal_code: "11234",
        offset: "0",
        limit: "20",
        sort: "RELEVANT_AGENTS",
      },
      headers: {
        "x-rapidapi-key": "63badcced2msh17a9198c3878be3p15b6a0jsnb81acb032f80",
        "x-rapidapi-host": "realty-in-us.p.rapidapi.com",
        "Content-Type": "application/json",
      },
    });
    console.log(responce.data);
    if (responce.status == 200) {
      setAgents(responce.data.data.search_agents.agents);
    }
  };
  useEffect(() => {
    getAgents();
  }, []);

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5 fw-bold text-primary">Agents Lists</h2>

      {agents.length > 0 && (
        <div className="row g-4 justify-content-center">
          {agents.map((i) => (
            <div className="col-lg-3 col-md-4 col-sm-6" key={i.id}>
              <div className="card h-100 shadow-lg border-0 rounded-4 overflow-hidden">
                <div className="card-body text-center">
                  <div
                    className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle bg-primary text-white fw-bold"
                    style={{ width: "70px", height: "70px", fontSize: "22px" }}
                  >
                    {i.avatar.initials}
                  </div>

                  <h5 className="fw-bold mb-1">{i.broker.name}</h5>
                  <p className="text-muted small mb-2">{i.city}</p>

                  <p className="small mb-1">
                    <strong>ID:</strong> {i.broker.fulfillment_id}
                  </p>

                  <p className="small text-secondary mb-3">
                    {i.avatar.__typename}
                  </p>

                  <a
                    href={"/detailsAgent/" + i.id}
                    className="btn btn-primary btn-sm rounded-pill px-4"
                  >
                    More Details
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AgentsList;
