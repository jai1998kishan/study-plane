import Card from "../components/Card";
import { studyPlans } from "../data/sampledata.js";

// src/pages/Home.jsx
const Home = () => {
  return (
    <>
      <Card data={studyPlans} />
    </>
  );
};

export default Home;
