import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const DetailsAgent = () => {
  const [details, setDetails] = useState([]);
  const params = useParams();
  const id = params.id;

  const getDetails = async () => {
    const responce = await axios({
      method: 'GET',
      url: 'https://realty-in-us.p.rapidapi.com/agents/v2/' + id,
      params: {
        postal_code: '11234',
        offset: '0',
        limit: '20',
        sort: 'RELEVANT_AGENTS'
      },
      headers: {
        'x-rapidapi-key': '63badcced2msh17a9198c3878be3p15b6a0jsnb81acb032f80',
        'x-rapidapi-host': 'realty-in-us.p.rapidapi.com',
        'Content-Type': 'application/json'
      }
    });
    console.log(responce.data);
    if (responce.status == 200) {
      setDetails(responce.data);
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
          <h4 className="text-center pt-3">{details.__typename}</h4>
          <p className="text-center">{details.property_id} </p>
          <p className="text-center ">{details.listing_id}</p>
          <p className="text-center"> {details.status}</p>
        </>
      )}
    </div>
  );
};

export default DetailsAgent;
