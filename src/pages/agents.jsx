import axios from "axios";
import { useEffect, useState } from "react";

const Agents = () => {
  const [agents, setAgents] = useState("");

  const getAgents = async () => {
    const responce = await axios({
      method: "GET",
      url: "https://realty-in-us.p.rapidapi.com/agents/v2/search-location",
      params: {
        area_types: "neighborhood,city,county,postal_code,building,street",
        limit: "10",
        input: "cali",
      },
      headers: {
        "x-rapidapi-key": "63badcced2msh17a9198c3878be3p15b6a0jsnb81acb032f80",
        "x-rapidapi-host": "realty-in-us.p.rapidapi.com",
        "Content-Type": "application/json",
      },
    });
    console.log(responce.data);
    if (responce.status == 200) {
      setAgents(responce.data.data.agents_location_search.auto_complete);
    }
  };
  useEffect(() => {
    getAgents();
  }, []);

  // return (
  //   <div className="container-fluid">
  //     <h2 className="text-center pt-5 pb-3 text-success">
  //       Agents Search Location
  //     </h2>

  //     {agents.length > 0 && (
  //       <div className="row">
  //         {agents.map((i) => (
  //           <div className="col-3 ms-5 pt-2 pb-3 mb-5 me-2 card bg-success text-center p-2 text-success bg-opacity-50">
  //             <p>{i.area_type}</p>
  //             <p>{i.score}</p>
  //             <p>{i.city}</p>
            
  //           </div>
  //         ))}
  //       </div>
  //     )}
      
  //   </div>
  // );
  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-5 text-success">
        🔍 Agents Search Location
      </h2>
  
      {agents.length > 0 && (
        <div className="row g-4 justify-content-center">
          {agents.map((i, index) => (
            <div className="col-lg-3 col-md-4 col-sm-6" key={index}>
              <div className="card h-100 border-0 shadow-sm rounded-4 hover-shadow">
  
                <div className="card-body text-center p-4">
  
                  {/* Icon circle */}
                  <div
                    className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle bg-success-subtle text-success fw-bold"
                    style={{ width: "60px", height: "60px", fontSize: "20px" }}
                  >
                    📍
                  </div>
  
                  {/* City */}
                  <h5 className="fw-bold mb-1">
                    {i.city || "Unknown"}
                  </h5>
  
                  {/* Area type */}
                  <p className="text-muted small mb-3">
                    {i.area_type}
                  </p>
  
                  {/* Score */}
                  <div className="bg-light rounded-3 py-2 px-3">
                    <span className="small text-muted">Score: </span>
                    <span className="fw-bold text-success">
                      {i.score}
                    </span>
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

export default Agents;
