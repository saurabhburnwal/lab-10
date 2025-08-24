export default function RestaurantsPage() {
  const restaurants = [
    { id: 1, name: "Pasta Palace", cuisine: "Italian", eta: "25-35 min" },
    { id: 2, name: "Sakura Sushi", cuisine: "Japanese", eta: "20-30 min" },
    { id: 3, name: "Burger Barn", cuisine: "American", eta: "15-25 min" },
  ];
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Restaurants</h1>
      <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {restaurants.map((r) => (
          <li key={r.id} className="rounded-lg border p-4 hover:shadow-sm">
            <h3 className="font-medium">{r.name}</h3>
            <p className="text-sm text-neutral-600">{r.cuisine}</p>
            <p className="text-xs text-neutral-500">ETA: {r.eta}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
