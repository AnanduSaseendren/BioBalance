import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import LoadingScreen from "../components/LoadingScreen";
import DailyActivities from "./DailyActivities";
import WorkoutPlans from "./WorkoutPlans";
import DietPlans from "./DietPlans";
import ProfilePage from "./ProfilePage";

export default function Dashboard() {
  return (
    <>
      <LoadingScreen />
      <div className="flex">
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-h-screen">
          <Topbar />
          <main className="p-6 bg-gray-50 flex-1 animate-fadeIn">
            <Routes>
              <Route path="daily-activities" element={<DailyActivities />} />
              <Route path="profile" element={<ProfilePage />} />
              <Route path="workout-plans" element={<WorkoutPlans />} />
              <Route path="diet-plans" element={<DietPlans />} />
              <Route path="*" element={<Navigate to="daily-activities" />} />
            </Routes>
          </main>
        </div>
      </div>
    </>
  );
}
