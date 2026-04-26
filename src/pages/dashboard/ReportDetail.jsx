import { useParams } from "react-router";

export const ReportDetail = () => {
  const { year, month } = useParams();

  return (
    <>
      {year.length === 4 ? (
        <h2>Report Year: {year}</h2>
      ) : (
        <p style={{ color: "red" }}>Invalid report period.</p>
      )}
      {month > 0 && month < 13 ? (
        <h2>Report Month: {month}</h2>
      ) : (
        <p style={{ color: "red" }}>Invalid report period.</p>
      )}
    </>
  );
};
