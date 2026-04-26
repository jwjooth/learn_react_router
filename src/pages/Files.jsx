import { createRoot } from "react-dom/client";
import { useParams } from "react-router";

export const FilesPage = () => {
  const { "*": filePath } = useParams();

  return (
    <>
      <h2>File Browser</h2>
      <p>Current path: /files/{filePath} </p>
    </>
  );
};

createRoot(document.getElementById("root")).render(<FilesPage />);
