import { useEffect, useState } from "react";

export default function WorkoutPlans() {
  const [plans, setPlans] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch("http://localhost:5000/api/plans", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        setPlans(data.plan);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  if (loading) return <p>Loading workout & diet plans...</p>;
  if (!plans) return <p>No plans available.</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">🏋️ Your AI Workout & Diet Plan</h2>

      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-3">Workout Plans</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {plans.workouts?.map((w, i) => (
            <div key={i} className="p-4 bg-white rounded-xl shadow">
              <h4 className="font-bold">{w.day}</h4>
              <p>{w.activity}</p>
              <p className="text-gray-500">⏱ {w.duration}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">Diet Plans</h3>
        <div className="space-y-3">
          {plans.diet?.map((d, i) => (
            <div key={i} className="p-4 bg-green-50 border rounded-lg">
              <h4 className="font-bold">{d.meal}</h4>
              <p>{d.items}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
