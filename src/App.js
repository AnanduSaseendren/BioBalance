import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import DailyActivities from "./pages/DailyActivities";
import WorkoutPlans from "./pages/WorkoutPlans";
import DietPlans from "./pages/DietPlans";
import LoginPage from "./pages/LoginPage";
import Register from "./pages/Register";
import ProfilePage from "./pages/ProfilePage";

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<Register />} />
      <Route path="/profile" element={<ProfilePage />} />

      {/* Dashboard routes */}
      <Route path="/dashboard" element={<Dashboard />}>
        <Route index element={<DailyActivities />} />
        <Route path="daily-activities" element={<DailyActivities />} />
        <Route path="workout-plans" element={<WorkoutPlans />} />
        <Route path="diet-plans" element={<DietPlans />} />
      </Route>
    </Routes>
  );
}

export default App;
