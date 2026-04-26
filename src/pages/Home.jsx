import { useNavigate } from "react-router";

export const HomePage = () => {
  const navigate = useNavigate();

  return (
    <>
      <h1>Home</h1>
      <p>Welcome to the home page!</p>
      <button onClick={() => navigate("/dashboard")}>Go to Dashboard</button>
      <button onClick={() => navigate("/about")}>Go to About</button>
      <button onClick={() => navigate(-1)}>Go Back</button>
    </>
  );
};
