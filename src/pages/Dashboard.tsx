import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

const Dashboard = () => {
  const user = useSelector((s: RootState) => s.auth.user);
  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-2">Dashboard</h1>
      <p className="text-slate-300">Welcome{user ? `, ${user.email}` : ""}.</p>
    </div>
  );
};

export default Dashboard;
