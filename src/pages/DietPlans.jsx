export default function DietPlans() {
  const diet = [
    {
      id: 1,
      meal: "Breakfast",
      items: "Oats, Banana, Green Tea",
    },
    {
      id: 2,
      meal: "Lunch",
      items: "Grilled Chicken, Rice, Salad",
    },
    {
      id: 3,
      meal: "Snack",
      items: "Protein Shake, Nuts",
    },
    {
      id: 4,
      meal: "Dinner",
      items: "Fish, Vegetables, Brown Rice",
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">🥗 Diet Plans</h2>
      <div className="space-y-4">
        {diet.map((d) => (
          <div
            key={d.id}
            className="p-5 bg-white rounded-lg shadow hover:shadow-md transition"
          >
            <h3 className="text-lg font-semibold">{d.meal}</h3>
            <p className="text-gray-600">{d.items}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
