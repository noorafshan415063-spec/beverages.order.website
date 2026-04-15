import { products } from '../data/products'
import { useCart } from '../context/CartContext'

export default function Menu() {
  const { addItem } = useCart()

  return (
    <section className="space-y-10 py-10 animate-fade-in-up">
      <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-8 py-10 text-white shadow-2xl">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">
            Discover
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Fresh drinks ready to order
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">
            Handcrafted beverages made to order with premium ingredients, bold flavors, and beautiful presentation.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <article
            key={product.id}
            className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            <div className="relative overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 shadow-sm">
                {product.tags[0] ?? 'Fresh'}
              </div>
            </div>

            <div className="space-y-4 p-6">
              <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                  {product.tags.join(' • ')}
                </p>
                <h2 className="text-2xl font-semibold text-slate-900">{product.name}</h2>
              </div>
              <p className="text-sm leading-6 text-slate-600">{product.description}</p>
              <div className="flex items-center justify-between gap-4">
                <span className="text-xl font-semibold text-slate-900">
                  ${product.price.toFixed(2)}
                </span>
                <button
                  onClick={() => addItem(product)}
                  className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition duration-200 hover:bg-sky-500 active:scale-95"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
