import { useParams } from "react-router";

export const NotFoundPage = () => {
  const params = useParams();

  return (
    <>
      <h1>404 - Page Not Found</h1>
      <p>No route matched: /{params["*"]}</p>
    </>
  );
};
