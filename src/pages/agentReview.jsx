import axios from "axios";
import { useEffect, useState } from "react";

const AgentReview = () => {
  const [agents, setAgents] = useState("");

  const getAgents = async () => {
    const responce = await axios({
      method: "GET",
      url: "https://realty-in-us.p.rapidapi.com/agents/get-reviews",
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
  //     <h2 className="text-center pt-5 pb-3 text-warning">Agent Get Reviews</h2>
  //     {agents.length > 0 && (
  //       <div className="row">
  //         {agents.map((i) => (
  //           <div className="col-3 ms-5 pt-2 pb-3 mb-5 me-2 card bg-warning text-center p-2 text-dark bg-opacity-50">
  //             <p>{i.comment}</p>
  //             <p>{i.describe_yourself}</p>
  //             <p>{i.id}</p>
  //             <p>{i.location}</p>
  //           </div>
  //         ))}
  //       </div>
  //     )}
  //   </div>
  // );
  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-5 text-warning">
        📝 Agent Reviews
      </h2>
  
      {agents.length > 0 && (
        <div className="row g-4 justify-content-center">
          {agents.map((i) => (
            <div className="col-xl-3 col-lg-4 col-md-6" key={i.id}>
              <div className="card h-100 border-0 shadow-lg rounded-4">
  
                <div className="card-body p-4 d-flex flex-column">
  
                  {/* Comment */}
                  <p className="fst-italic text-dark mb-4 flex-grow-1">
                    “{i.comment}”
                  </p>
  
                  <hr />
  
                  {/* User */}
                  <div className="mt-3">
  
                    <h6 className="fw-bold mb-1">
                      {i.describe_yourself}
                    </h6>
  
                    <p className="text-muted small mb-1">
                      📍 {i.location}
                    </p>
  
                    <p className="small text-secondary mb-0">
                      ID: {i.id}
                    </p>
  
                  </div>
  
                </div>
  
                {/* Footer */}
                <div className="bg-warning-subtle text-center py-2 rounded-bottom-4">
                  <small className="text-warning fw-semibold">
                    Verified Review
                  </small>
                </div>
  
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AgentReview;
