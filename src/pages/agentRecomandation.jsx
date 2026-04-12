import axios from "axios";
import { useEffect, useState } from "react";

const AgentRecomandation = () => {
  const [agents, setAgents] = useState("");

  const getAgents = async () => {
    const responce = await axios({
      method: "GET",
      url: "https://realty-in-us.p.rapidapi.com/agents/get-recommendations",
      params: {
        advertiser_id: "1633379",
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

  // return (
  //   <div className="container-fluid">
  //     <h2 className="text-center pt-5 pb-3 text-secondary">
  //       Agent Get Recomandation
  //     </h2>
  //     {agents.length > 0 && (
  //       <div className="row">
  //         {agents.map((i) => (
  //           <div className="col-10 ms-5 pt-2 pb-3 mb-5 me-2 card bg-dark text-center p-2 text-dark bg-opacity-50">
  //             <p>{i.comment}</p>
  //             <p>{i.display_name}</p>
  //             <p>{i.email}</p>
  //             <p>{i.id}</p>
  //             <p>{i.last_updated}</p>
  //             <p>{i.year}</p>
  //           </div>
  //         ))}
  //       </div>
  //     )}
  //   </div>
  // );
  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-5 text-secondary">
        ⭐ Agent Recommendations
      </h2>
  
      {agents.length > 0 && (
        <div className="row g-4 justify-content-center">
          {agents.map((i) => (
            <div className="col-lg-6 col-md-8" key={i.id}>
              <div className="card border-0 shadow-lg rounded-4 h-100">
  
                <div className="card-body p-4">
  
                  {/* Comment */}
                  <p className="mb-4 fst-italic text-dark">
                    “{i.comment}”
                  </p>
  
                  <hr />
  
                  {/* User info */}
                  <div className="d-flex justify-content-between align-items-center mt-3">
  
                    <div>
                      <h6 className="fw-bold mb-0">
                        {i.display_name}
                      </h6>
                      <small className="text-muted">
                        {i.email}
                      </small>
                    </div>
  
                    <div className="text-end">
                      <span className="badge bg-secondary-subtle text-secondary px-3 py-2 rounded-pill">
                        {i.year}
                      </span>
                      <p className="small text-muted mb-0 mt-1">
                        Updated: {i.last_updated}
                      </p>
                    </div>
  
                  </div>
  
                </div>
  
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );  
};

export default AgentRecomandation;
