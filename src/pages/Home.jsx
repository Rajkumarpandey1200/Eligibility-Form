import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div>
      {/* Other homepage content */}

      <button
        onClick={() => navigate("/eligibility-form")}
        className="mt-10 px-6 py-3 bg-green-600 text-white rounded-full hover:bg-pink-700 transition"
      >
        Start Eligibility Check
      </button>
    </div>
  );
};
export default Home;