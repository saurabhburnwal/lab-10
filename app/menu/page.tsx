import Image from "next/image";

const items = [
  { id: 1, name: "Margherita Pizza", price: 8.99, img: "/cat-pizza.svg" },
  { id: 2, name: "Classic Burger", price: 6.49, img: "/cat-burger.svg" },
  { id: 3, name: "Salmon Sushi", price: 12.5, img: "/cat-sushi.svg" },
  { id: 4, name: "Chocolate Cake", price: 4.2, img: "/cat-dessert.svg" },
];

export default function MenuPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Menu</h1>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {items.map((it) => (
          <article key={it.id} className="rounded-lg border p-4 space-y-3 hover:shadow-sm">
            <Image src={it.img} alt={it.name} width={96} height={96} />
            <h3 className="font-medium">{it.name}</h3>
            <p className="text-sm text-neutral-600">${it.price.toFixed(2)}</p>
            <button className="px-3 py-1.5 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700">Add to cart</button>
          </article>
        ))}
      </div>
    </section>
  );
}
