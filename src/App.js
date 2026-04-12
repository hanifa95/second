import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Location from "./pages/location";
import Properties from "./pages/properties";
import Agents from "./pages/agents";
import AgentsList from "./pages/agentsList";
import AgentProfile from "./pages/agentProfile";
import AgentReview from "./pages/agentReview";
import AgentRecomandation from "./pages/agentRecomandation";
import AgentsListing from "./pages/agentListing";
import Mortgage from "./pages/mortgage";
import MortgageCalculate from "./pages/mortgageCalculate";
import Details from "./pages/details";
import DetailsAgent from "./pages/detailsAgent";
import Example from "./pages/example";


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Location/>}></Route>
          <Route path="/properties" element={<Properties/>}></Route>
          <Route path="/details/:id" element={<Details/>}></Route>
          <Route path="/agents" element={<Agents/>}></Route>
          <Route path="/agentsList" element={<AgentsList/>}></Route>
          <Route path="/detailsAgent/:id" element={<DetailsAgent/>}></Route>
          <Route path="/agentProfile" element={<AgentProfile/>}></Route>
          <Route path="/agentReview" element={<AgentReview/>}></Route>
          <Route path="/agentRecomandation" element={<AgentRecomandation/>}></Route>
          <Route path="/agentsListing" element={<AgentsListing/>}></Route>
          <Route path="/mortgage" element={<Mortgage/>}></Route>
          <Route path="/mortgageCalculate" element={<MortgageCalculate/>}></Route>
          <Route path="/example" element={<Example/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
