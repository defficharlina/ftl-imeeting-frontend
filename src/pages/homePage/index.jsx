import { DashboardComponents } from "../../components";

function Dashboard() {
  // Use environment variable or fallback to localhost
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5433";

  return (
    <DashboardComponents
      OwnerName={"FTL iMeeting"}
      urlApi={apiUrl}
    />
  );
}

export default Dashboard;
