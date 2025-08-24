import Image from "next/image";

export default function Home() {
  return (
    <section className="space-y-12">
      <div className="grid gap-6 md:grid-cols-2 items-center">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">Fresh food, fast delivery</h1>
          <p className="text-neutral-600">
            Discover restaurants near you and get your favorite meals delivered hot and fast.
          </p>
          <div className="flex gap-3">
            <a href="/menu" className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700">Browse Menu</a>
            <a href="/restaurants" className="px-4 py-2 rounded-md border hover:bg-neutral-50">Find Restaurants</a>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
          <Image src="/banner.jpg" alt="Delicious food banner" fill className="object-cover" priority />
        </div>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        {[
          { title: "Pizza", img: "/cat-pizza.svg" },
          { title: "Burgers", img: "/cat-burger.svg" },
          { title: "Sushi", img: "/cat-sushi.svg" },
          { title: "Desserts", img: "/cat-dessert.svg" },
        ].map((c) => (
          <article key={c.title} className="rounded-lg border p-4 flex items-center gap-3 hover:shadow-sm">
            <Image src={c.img} alt={c.title} width={48} height={48} />
            <h3 className="font-medium">{c.title}</h3>
          </article>
        ))}
      </section>
    </section>
  );
}
