import axios from "axios";
import { useEffect, useState } from "react";

const AgentsListing = () => {
  const [agents, setAgents] = useState("");

  const getAgents = async () => {
    const responce = await axios({
      method: "GET",
      url: "https://realty-in-us.p.rapidapi.com/agents/get-listings",
      params: {
        fulfillment_id: "1633379",
        id: "AVCA",
        agent_id: "77018",
        type: "all",
        page: "1",
      },
      headers: {
        "x-rapidapi-key": "63badcced2msh17a9198c3878be3p15b6a0jsnb81acb032f80",
        "x-rapidapi-host": "realty-in-us.p.rapidapi.com",
        "Content-Type": "application/json",
      },
    });
    console.log(responce.data);
    if (responce.status == 200) {
      setAgents(responce.data.data.forSale.results);
    }
  };
  useEffect(() => {
    getAgents();
  }, []);

  // return (
  //   <div className="container-fluid">
  //     <h2 className="text-center pt-5 pb-3 text-primary">Get Agents Listing</h2>
  //     {agents.length > 0 && (
  //       <div className="row">
  //         {agents.map((i) => (
  //           <div className="col-3 ms-5 pt-2 pb-3 mb-5 me-2 card bg-primary text-center p-2 text-dark bg-opacity-50">
  //             <p>{i.description.sold_date}</p>
  //             <p>{i.description.lot_sqft}</p>
  //             <p>{i.description.type}</p>
  //             <p>{i.list_date}</p>
  //             <p>{i.listing_id}</p>
  //             <p>{i.location.address.line}</p>
  //             <p>{i.location.address.city}</p>
  //             <p>{i.location.address.state_code}</p>
  //             <p>{i.location.address.state}</p>
  //             <p>{i.location.address.postal_code}</p>
  //           </div>
  //         ))}
  //       </div>
  //     )}
  //   </div>
  // );

  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-5 text-primary">
        🏡 Agents Listings
      </h2>
  
      {agents.length > 0 && (
        <div className="row g-4">
          {agents.map((i) => (
            <div className="col-xl-3 col-lg-4 col-md-6" key={i.listing_id}>
              <div className="card h-100 border-0 shadow-lg rounded-4 overflow-hidden">
  
                {/* Header */}
                <div className="bg-primary text-white p-3">
                  <h6 className="mb-0 fw-semibold">
                    {i.description.type}
                  </h6>
                  <small>
                    Listed: {i.list_date}
                  </small>
                </div>
  
                <div className="card-body p-4">
  
                  {/* Address */}
                  <h6 className="fw-bold mb-2">
                    {i.location.address.line}
                  </h6>
                  <p className="text-muted small mb-3">
                    {i.location.address.city}, {i.location.address.state_code} {i.location.address.postal_code}
                  </p>
  
                  {/* Details */}
                  <div className="bg-light rounded-3 p-3 mb-3">
  
                    <div className="d-flex justify-content-between small mb-2">
                      <span className="text-muted">Lot size</span>
                      <span className="fw-semibold">
                        {i.description.lot_sqft || "—"} sqft
                      </span>
                    </div>
  
                    <div className="d-flex justify-content-between small mb-2">
                      <span className="text-muted">Sold date</span>
                      <span className="fw-semibold">
                        {i.description.sold_date || "—"}
                      </span>
                    </div>
  
                    <div className="d-flex justify-content-between small">
                      <span className="text-muted">Listing ID</span>
                      <span className="fw-semibold text-primary">
                        {i.listing_id}
                      </span>
                    </div>
  
                  </div>
  
                  {/* Footer */}
                  <div className="text-center">
                    <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill">
                      {i.location.address.state}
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

export default AgentsListing;
