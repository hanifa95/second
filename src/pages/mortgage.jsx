import axios from "axios";
import { useEffect, useState } from "react";

const Mortgage = () => {
  const [mortgage, setmortgage] = useState(null);

  const getMortgage = async () => {
    const responce = await axios({
      method: "GET",
      url: "https://realty-in-us.p.rapidapi.com/mortgage/v2/check-rates",
      params: {
        postal_code: "90004",
      },
      headers: {
        "x-rapidapi-key": "63badcced2msh17a9198c3878be3p15b6a0jsnb81acb032f80",
        "x-rapidapi-host": "realty-in-us.p.rapidapi.com",
        "Content-Type": "application/json",
      },
    });
    console.log(responce.data);
    if (responce.status == 200) {
      setmortgage(responce.data.data.loan_analysis);
    }
  };
  useEffect(() => {
    getMortgage();
  }, []);

  // return (
  //   <div className="container-fluid">
  //     <h2 className="text-center pt-5 pb-3 text-primary">
  //       Mortgage Check Rates
  //     </h2>
 

  //     {mortgage != null && (
  //       <div className="pt-4 pb-3 text-primary">
  //         <p className="text-center "> {mortgage.market.mortgage_data.__typename}</p>
  //         <p className="text-center "> {mortgage.market.mortgage_data.insurance_rate}</p>
  //         <p className="text-center "> {mortgage.market.mortgage_data.property_tax_rate}</p>
  //         <p className="text-center">{mortgage.loan_amount}</p>
  //       </div>
  //     )}
  //   </div>
  // );
  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-5 text-primary">
        🏠 Mortgage Check Rates
      </h2>
  
      {mortgage != null && (
        <div className="row justify-content-center">
          <div className="col-lg-6">
  
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
  
              {/* Header */}
              <div className="bg-primary text-white text-center p-4">
                <h5 className="mb-1 fw-bold">Mortgage Overview</h5>
                <small>Real-time loan analysis</small>
              </div>
  
              {/* Body */}
              <div className="card-body p-4">
  
                {/* Loan amount */}
                <div className="text-center mb-4">
                  <h3 className="fw-bold text-primary mb-0">
                    ${mortgage.loan_amount}
                  </h3>
                  <small className="text-muted">Loan Amount</small>
                </div>
  
                <hr />
  
                {/* Mortgage data */}
                <div className="mb-3 d-flex justify-content-between">
                  <span className="text-muted small">
                    Type
                  </span>
                  <span className="fw-semibold text-dark small">
                    {mortgage.market.mortgage_data.__typename}
                  </span>
                </div>
  
                <div className="mb-3 d-flex justify-content-between">
                  <span className="text-muted small">
                    Insurance Rate
                  </span>
                  <span className="fw-semibold text-primary small">
                    {mortgage.market.mortgage_data.insurance_rate}
                  </span>
                </div>
  
                <div className="mb-3 d-flex justify-content-between">
                  <span className="text-muted small">
                    Property Tax Rate
                  </span>
                  <span className="fw-semibold text-primary small">
                    {mortgage.market.mortgage_data.property_tax_rate}
                  </span>
                </div>
  
              </div>
  
              {/* Footer */}
              <div className="bg-light text-center py-3">
                <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill">
                  Financial Data
                </span>
              </div>
  
            </div>
  
          </div>
        </div>
      )}
    </div>
  );
};

export default Mortgage;
