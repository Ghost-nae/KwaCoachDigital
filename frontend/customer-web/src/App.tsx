import { useMemo, useState } from "react";
import { formatZar, menu, type MenuItem } from "./menu";

type CartLine = { item: MenuItem; quantity: number; pap: boolean };

export default function App() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState<CartLine[]>([]);
  const categories = ["All", "Signature", "Ribs & grill", "Traditional", "Sides"];
  const visible = useMemo(
    () => menu.filter((item) => category === "All" || item.category === category),
    [category],
  );
  const total = cart.reduce(
    (sum, line) => sum + (line.item.priceCents + (line.pap ? line.item.papPriceCents ?? 0 : 0)) * line.quantity,
    0,
  );

  function add(item: MenuItem, pap = false) {
    setCart((current) => {
      const existing = current.find((line) => line.item.id === item.id && line.pap === pap);
      if (existing) return current.map((line) =>
        line.item.id === item.id && line.pap === pap ? { ...line, quantity: line.quantity + 1 } : line,
      );
      return [...current, { item, quantity: 1, pap }];
    });
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">KC</span><span>KWA COACH<small>KLIPSPRUIT · SOWETO</small></span></a>
        <a className="cart-link" href="#order">Your order <b>{cart.reduce((n, line) => n + line.quantity, 0)}</b></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">GOOD FOOD. KASI ROOTS.</p>
          <h1>Come hungry.<br /><em>Leave happy.</em></h1>
          <p className="hero-description">Your favourites, made to enjoy. Browse the menu and place a collection order.</p>
          <a className="primary-button" href="#menu">Explore the menu <span>↘</span></a>
        </div>
        <div className="hero-art" role="img" aria-label="Food photography placeholder">
          <div className="art-label"><span>MADE FOR THE TABLE</span><strong>FLAVOUR<br />THAT HITS<br />HOME.</strong></div>
        </div>
      </section>

      <section className="menu-section" id="menu">
        <div className="section-heading"><div><p className="eyebrow">THE GOOD STUFF</p><h2>Our menu<span>.</span></h2></div><p>Pick your main. Add sides only if you feel like it.</p></div>
        <nav className="filters" aria-label="Menu categories">
          {categories.map((name) => <button key={name} className={category === name ? "filter active" : "filter"} onClick={() => setCategory(name)}>{name}</button>)}
        </nav>
        <div className="menu-grid">
          {visible.map((item) => <MenuCard key={item.id} item={item} onAdd={add} />)}
        </div>
      </section>

      <section className="order-section" id="order">
        <div><p className="eyebrow">READY WHEN YOU ARE</p><h2>Your collection order<span>.</span></h2><p className="muted">Sides are optional. Collection only in this prototype.</p></div>
        <div className="order-panel">
          {cart.length === 0 ? <p className="empty">Your order is empty. Add something delicious from the menu.</p> : cart.map((line, index) => (
            <div className="order-line" key={index}>
              <div><strong>{line.item.name}{line.pap ? " + Pap" : ""}</strong><small>Qty {line.quantity}</small></div>
              <strong>{formatZar((line.item.priceCents + (line.pap ? line.item.papPriceCents ?? 0 : 0)) * line.quantity)}</strong>
            </div>
          ))}
          <div className="order-total"><span>Subtotal</span><strong>{formatZar(total)}</strong></div>
          <button className="checkout-button" disabled={cart.length === 0} onClick={() => window.alert("Checkout will be connected after the backend and restaurant operating rules are confirmed.")}>Continue to checkout</button>
          <small className="prototype-note">Prototype only — no payment or order is submitted.</small>
        </div>
      </section>
      <footer><span>KWA COACH · KLIPSPRUIT</span><span>Menu prices are working estimates pending restaurant confirmation.</span></footer>
    </main>
  );
}

function MenuCard({ item, onAdd }: { item: MenuItem; onAdd: (item: MenuItem, pap?: boolean) => void }) {
  const [pap, setPap] = useState(item.pap === "included");
  return (
    <article className="menu-card">
      <div className="dish-art"><span>{item.category}</span><b>{item.name.split(" ").map((part) => part[0]).join("").slice(0, 3)}</b></div>
      <div className="dish-content">
        <div className="dish-title"><h3>{item.name}</h3><strong>{formatZar(item.priceCents)}</strong></div>
        <p>{item.description}</p>
        {item.estimatedPrice && <small className="estimate">Estimated price — confirm before launch</small>}
        {item.pap === "optional" && <label className="pap-option"><input type="checkbox" checked={pap} onChange={(event) => setPap(event.target.checked)} /> Add pap (+R10)</label>}
        {item.pap === "included" && <small className="included">✓ One pap included</small>}
        <button className="add-button" onClick={() => onAdd(item, item.pap === "optional" && pap)}>Add to order <span>+</span></button>
      </div>
    </article>
  );
}
