import { useNavigate } from "react-router-dom";

export default function Topbar() {
  const navigate = useNavigate();

  return (
    <div className="h-16 bg-white shadow flex items-center justify-end px-6">
      <button
        onClick={() => navigate("/profile")}
        className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white hover:bg-emerald-700 transition"
      >
        👤
      </button>
    </div>
  );
}
