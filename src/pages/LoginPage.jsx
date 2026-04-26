import { useState } from "react";
import { createRoot } from "react-dom/client";
import { useNavigate } from "react-router";

export const LoginPage = () => {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    return name.length > 2 ? (
      navigate("/dashboard")
    ) : (
      <div>"Username is required"</div>
    );
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>
          Username:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>{" "}
        <br />
        <button type="submit">Login</button>
      </form>
    </>
  );
};

createRoot(document.getElementById("root")).render(<LoginPage />);
