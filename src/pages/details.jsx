import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Details = () => {
  const [details, setDetails] = useState([]);
  const params = useParams();
  const id = params.id;

  const getDetails = async () => {
    const responce = await axios({
      method: "POST",
      url: "https://realty-in-us.p.rapidapi.com/properties/v3/" + id,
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
      setDetails(responce.data.data);
    }
  };
  useEffect(() => {
    getDetails();
  }, []);

  return (
    <div>
      <h1 className="text-danger  text-center mt-4 pt-4">Details</h1>
      {details != null && (
        <>
          <h4 className="text-center pt-3">Typename:{details.__typename}</h4>
          <p className="text-center">Property Id: {details.property_id} </p>
          <p className="text-center ">{details.listing_id}</p>
          <p className="text-center">Status: {details.status}</p>
        </>
      )}
    </div>
  );
};

export default Details; 
