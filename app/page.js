// app/page.js
import { items } from "./data";
import Hero from "./components/Hero";
import CardGrid from "./components/CardGrid";

export default function Home() {
  return (
    <main>
      <Hero
        title="🎮 My Favorite Video Games"
        tagline="A few games I could play forever — and why they're worth your time."
      />
       {/* <div className="grid">
        {items.map((item) => (
          <article className="card" key={item.id}>
            <div className="emoji">{item.emoji}</div>
            <h2>{item.name}</h2>
            <p>{item.blurb}</p>
            <p className="stars">{"⭐".repeat(item.rating)}</p>
          </article>
        ))}
      </div> */}
      <CardGrid items={items} />
    </main>
  );
}
