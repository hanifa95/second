import axios from "axios";
import { useEffect, useState } from "react";

const Location = () => {
  const [locations, setLocations] = useState("");

  const getLocation = async () => {
    const responce = await axios({
      method: "GET",
      url: "https://realty-in-us.p.rapidapi.com/locations/v2/auto-complete",
      params: {
        input: "new york",
        limit: "10",
      },
      headers: {
        "x-rapidapi-key": "63badcced2msh17a9198c3878be3p15b6a0jsnb81acb032f80",
        "x-rapidapi-host": "realty-in-us.p.rapidapi.com",
        "Content-Type": "application/json",
      },
    });
    console.log(responce.data);
    if (responce.status == 200) {
      setLocations(responce.data.autocomplete);
    }
  };
  useEffect(() => {
    getLocation();
  }, []);

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5 fw-bold text-danger">Location</h2>

      {locations.length > 0 && (
        <div className="row g-4 justify-content-center">
          {locations.map((i) => (
            <div className="col-lg-3 col-md-4 col-sm-6" key={i._id}>
              <div className="card h-100 border-0 shadow-lg rounded-4 overflow-hidden">
                <div className="card-body text-center">
                  <div className="mb-3">
                    <span className="badge bg-danger px-3 py-2 rounded-pill">
                      {i.area_type}
                    </span>
                  </div>

                  <h5 className="fw-bold mb-1">
                    {i.state}, {i.state_code}
                  </h5>

                  <p className="text-muted small mb-2">{i.country}</p>

                  <hr />

                  <p className="small mb-1">
                    <strong>ID:</strong> {i._id}
                  </p>

                  <p className="small mb-1">
                    <strong>School:</strong> {i.school || "N/A"}
                  </p>

                  <p className="small text-secondary">Score: {i._score}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Location;
