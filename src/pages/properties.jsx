import axios from "axios";
import { useEffect, useState } from "react";

const Properties = () => {
  const [properties, setProperties] = useState("");

  const getProperties = async () => {
    const responce = await axios({
      method: "POST",
      url: "https://realty-in-us.p.rapidapi.com/properties/v3/list",
      headers: {
        "x-rapidapi-key": "63badcced2msh17a9198c3878be3p15b6a0jsnb81acb032f80",
        "x-rapidapi-host": "realty-in-us.p.rapidapi.com",
        "Content-Type": "application/json",
      },
      data: {
        limit: 200,
        offset: 0,
        postal_code: "90004",
        status: ["for_sale", "ready_to_build"],
        sort: {
          direction: "desc",
          field: "list_date",
        },
      },
    });
    console.log(responce.data);
    if (responce.status == 200) {
      setProperties(responce.data.data.home_search.results);
    }
  };
  useEffect(() => {
    getProperties();
  }, []);

  // return (
  //   <div className="container-fluid">
  //     <h2 className="text-center pt-5 pb-3 text-danger">Properties List</h2>

  //     {properties.length > 0 && (
  //       <div className="row">
  //         {properties.map((i) => (
  //           <div className="col-3 ms-5 pt-2 pb-3 mb-5 me-2 card bg-danger text-center p-2 text-white bg-opacity-75">
  //             <p>{i.__typename}</p>
  //             <p>{i.property_id}</p>
  //             <p>{i.listing_id}</p>
  //             <p>{i.status}</p>
  //             <a href={"/details/" + i.id}>More Details</a>
  //           </div>
  //         ))}
  //       </div>
  //     )}
  //   </div>
  // );
  
  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-5 text-danger">
        🏡 Properties List
      </h2>
  
      {properties.length > 0 && (
        <div className="row g-4">
          {properties.map((i) => (
            <div className="col-xl-3 col-lg-4 col-md-6" key={i.property_id}>
              <div className="card h-100 border-0 shadow-lg rounded-4 overflow-hidden hover-shadow">
  
                {/* Header */}
                <div className="bg-danger text-white text-center p-3">
                  <small className="fw-semibold">
                    {i.status}
                  </small>
                </div>
  
                {/* Body */}
                <div className="card-body p-4 text-center">
  
                  {/* Property type */}
                  <h6 className="fw-bold mb-3">
                    {i.__typename}
                  </h6>
  
                  {/* IDs */}
                  <div className="bg-light rounded-3 p-3 mb-3 text-start">
  
                    <div className="d-flex justify-content-between small mb-2">
                      <span className="text-muted">Property ID</span>
                      <span className="fw-semibold text-dark">
                        {i.property_id}
                      </span>
                    </div>
  
                    <div className="d-flex justify-content-between small">
                      <span className="text-muted">Listing ID</span>
                      <span className="fw-semibold text-dark">
                        {i.listing_id}
                      </span>
                    </div>
  
                  </div>
  
                  {/* Button */}
                  <a
                    href={"/details/" + i.id}
                    className="btn btn-danger btn-sm rounded-pill px-4 w-100"
                  >
                    View Details
                  </a>
  
                </div>
  
                {/* Footer */}
                <div className="bg-danger-subtle text-center py-2">
                  <small className="text-danger fw-semibold">
                    Real Estate Listing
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

export default Properties;
