import axios from "axios";
import { useEffect, useState } from "react";

const MortgageCalculate = () => {
  const [mortgage, setmortgage] = useState(null);

  const getMortgage = async () => {
    const responce = await axios({
      method: "GET",
      url: "https://realty-in-us.p.rapidapi.com/mortgage/v2/calculate",
      params: {
        home_insurance: "56",
        property_tax_rate: "1.2485549449920654",
        down_payment: "44980",
        price: "224900",
        term: "30",
        rate: "3.827",
        hoa_fees: "0",
        apply_veterans_benefits: "false",
      },
      headers: {
        "x-rapidapi-key": "63badcced2msh17a9198c3878be3p15b6a0jsnb81acb032f80",
        "x-rapidapi-host": "realty-in-us.p.rapidapi.com",
        "Content-Type": "application/json",
      },
    });
    console.log(responce.data);
    if (responce.status == 200) {
      setmortgage(responce.data.data.loan_mortgage);
    }
  };
  useEffect(() => {
    getMortgage();
  }, []);

  // return (
  //   <div className="container-fluid">
  //     <h2 className="text-center pt-5 pb-3 text-warning">Mortgage Calculate</h2>

  //     {mortgage != null && (
  //       <div className="pt-4 pb-3 text-warning">
  //         <p className="text-center "> {mortgage.__typename}</p>
  //         <p className="text-center">{mortgage.loan_amount}</p>
  //         <p className="text-center">{mortgage.rate}</p>
  //         <p className="text-center">{mortgage.monthly_payment}</p>
  //       </div>
  //     )}
  //   </div>
  // );

  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-5 text-warning">
        🧮 Mortgage Calculator
      </h2>
  
      {mortgage != null && (
        <div className="row justify-content-center">
          <div className="col-lg-6">
  
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
  
              {/* Header */}
              <div className="bg-warning text-dark text-center p-4">
                <h5 className="mb-1 fw-bold">Loan Summary</h5>
                <small>Calculated mortgage breakdown</small>
              </div>
  
              {/* Body */}
              <div className="card-body p-4">
  
                {/* Loan amount highlight */}
                <div className="text-center mb-4">
                  <h3 className="fw-bold text-warning mb-0">
                    ${mortgage.loan_amount}
                  </h3>
                  <small className="text-muted">Loan Amount</small>
                </div>
  
                <hr />
  
                {/* Details */}
                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted small">Type</span>
                  <span className="fw-semibold small">
                    {mortgage.__typename}
                  </span>
                </div>
  
                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted small">Interest Rate</span>
                  <span className="fw-semibold text-warning small">
                    {mortgage.rate}%
                  </span>
                </div>
  
                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted small">Monthly Payment</span>
                  <span className="fw-bold text-dark small">
                    ${mortgage.monthly_payment}
                  </span>
                </div>
  
              </div>
  
              {/* Footer */}
              <div className="bg-light text-center py-3">
                <span className="badge bg-warning-subtle text-warning px-3 py-2 rounded-pill">
                  Auto Calculation
                </span>
              </div>
  
            </div>
  
          </div>
        </div>
      )}
    </div>
  );
};

export default MortgageCalculate;
