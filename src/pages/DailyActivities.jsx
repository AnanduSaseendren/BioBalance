export default function DailyActivities() {
  const activities = [
    { id: 1, task: "Morning Walk", time: "6:00 AM" },
    { id: 2, task: "Office Work", time: "9:00 AM - 5:00 PM" },
    { id: 3, task: "Grocery Shopping", time: "6:30 PM" },
    { id: 4, task: "Read Book", time: "9:00 PM" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">📅 Daily Activities</h2>
      <ul className="space-y-3">
        {activities.map((a) => (
          <li
            key={a.id}
            className="p-4 bg-white shadow rounded-lg flex justify-between items-center hover:shadow-md transition"
          >
            <span className="font-medium">{a.task}</span>
            <span className="text-gray-500">{a.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
