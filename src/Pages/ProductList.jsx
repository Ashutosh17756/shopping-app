import React, { useMemo, useState } from "react";
import SearchFilter from "../components/SearchFilter";
import CategoryFilter from "../components/CategoryFilter";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { ArrowRight, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";

const ProductList = () => {
  const { products } = useCart();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const result = products.filter((p) => (selectedCategory === "All" || p.category === selectedCategory) && (!q || `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(q)));
    return [...result].sort((a, b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : sort === "name" ? a.name.localeCompare(b.name) : 0);
  }, [products, search, selectedCategory, sort]);

  return <main className="container mx-auto px-4 md:px-8 pb-14">
    <section className="hero-banner">
      <div className="hero-glow" /><div className="relative z-10 max-w-2xl">
        <span className="eyebrow">NEXT-GEN SHOPPING</span>
        <h2 className="hero-title">Tech that looks <span className="gradient-text">as good</span> as it performs.</h2>
        <p className="hero-copy">Discover premium phones, laptops, tablets and cameras with a smooth, modern shopping experience.</p>
        <a href="#products" className="primary-button inline-flex w-fit">Explore Collection <ArrowRight /></a>
      </div>
      <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
    </section>
    <div className="feature-strip"><div><Truck /> Free shipping</div><div><ShieldCheck /> Secure checkout</div><div><RotateCcw /> 7-day returns</div></div>
    <SearchFilter search={search} setSearch={setSearch} sort={sort} setSort={setSort} />
    <CategoryFilter selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
    <section id="products" className="scroll-mt-24"><div className="flex items-end justify-between mt-8 mb-5"><div><p className="eyebrow">CURATED FOR YOU</p><h2 className="text-3xl md:text-4xl font-black">Featured Gear</h2></div><span className="text-gray-400">{filteredProducts.length} items</span></div>
    {filteredProducts.length ? <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">{filteredProducts.map((p, i) => <div key={p.id} className="reveal" style={{ animationDelay: `${i * 60}ms` }}><ProductCard products={p} /></div>)}</div> : <div className="empty-state"><p>No products found.</p><button onClick={() => {setSearch("");setSelectedCategory("All")}} className="primary-button">Clear Filters</button></div>}
    </section>
  </main>;
};
export default ProductList;
