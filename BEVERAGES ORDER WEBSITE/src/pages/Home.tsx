import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'

export default function Home() {
  const { addItem } = useCart()
  const featuredProducts = products.slice(0, 6)
  return (
    <section className="space-y-12 py-10 animate-fade-in-up">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/15 px-4 py-2 text-sm font-semibold text-sky-700 ring-1 ring-sky-200">
            <span className="inline-flex h-2 w-2 rounded-full bg-sky-500 animate-pulse-glow" />
            Fresh beverages, easy ordering
          </div>

          <div className="space-y-6">
            <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-slate-900 sm:text-6xl">
              Order your favorite drink in minutes.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              Browse our curated drink menu, add items to your cart, and checkout for fast delivery. Sign up or log in to save your order and access the admin dashboard if you manage the shop.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              to="/menu"
              className="inline-flex items-center justify-center rounded-full bg-sky-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-600/20 transition hover:bg-sky-500"
            >
              View menu
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Create account
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <h2 className="text-lg font-semibold text-slate-900">Fast delivery</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Get your favorite drink quickly with a smooth checkout and delivery flow.
              </p>
            </article>
            <article className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <h2 className="text-lg font-semibold text-slate-900">Premium ingredients</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Crafted with fresh fruit, premium coffee, and thoughtful flavor blends.
              </p>
            </article>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-900 shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80"
            alt="Premium coffee beverage"
            className="h-full min-h-[420px] w-full object-cover transition duration-700 hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent px-6 py-8">
            <div className="max-w-sm space-y-3 text-white">
              <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Small batch</p>
              <h2 className="text-3xl font-semibold">Seasonal handcrafted drinks</h2>
              <p className="text-sm leading-6 text-slate-200">
                Each beverage is made to order and served with a premium finishing touch.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <article className="rounded-[1.75rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg">
          <h2 className="text-xl font-semibold text-slate-900">Pick a drink.</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Choose from teas, coffee, smoothies, and wellness lattes made fresh.
          </p>
        </article>
        <article className="rounded-[1.75rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg">
          <h2 className="text-xl font-semibold text-slate-900">Add to cart.</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Customize quantities and save your favorites for fast checkout.
          </p>
        </article>
        <article className="rounded-[1.75rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg">
          <h2 className="text-xl font-semibold text-slate-900">Delivery or pickup.</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Enter your address at checkout and choose delivery for a quick arrival.
          </p>
        </article>
      </div>

      <div className="space-y-8 pt-8 border-t border-slate-200">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold text-slate-900">Featured beverages</h2>
          <p className="text-lg text-slate-600">Try some of our most popular drinks today</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <article
              key={product.id}
              className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute left-3 top-3 rounded-lg bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 shadow-sm">
                  {product.tags[0]}
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div>
                  <h3 className="font-semibold text-slate-900">{product.name}</h3>
                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">{product.description}</p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <span className="font-bold text-slate-900">${product.price.toFixed(2)}</span>
                  <button
                    onClick={() => addItem(product)}
                    className="rounded-full bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-500 active:scale-95"
                  >
                    Add
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <Link to="/menu" className="block w-full rounded-full bg-slate-900 px-6 py-4 text-center text-sm font-semibold text-white transition hover:bg-slate-800">
          View all beverages →
        </Link>
      </div>
    </section>
  )
}
