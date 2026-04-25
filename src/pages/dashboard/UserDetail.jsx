import { useParams } from "react-router";

export const UserDetail = () => {
  const params = useParams();

  return (
    <>
      <h2>User Detail</h2>
      <p>
        {params
          ? "Viewing profile for User ID: " + params.userId
          : "No user selected."}
      </p>
    </>
  );
};
