import { Link } from "react-router-dom"
import { useMemo } from "react"
import { products } from "data/products"
import { RecentlyViewedStrip } from "components/recently-viewed-strip"

export function HomeShowcase() {
  const filteredProducts = useMemo(() => products, [])

  const womenHero = filteredProducts.find((p) => p.category === "women") ?? products.find((p) => p.category === "women")
  const menHero = filteredProducts.find((p) => p.category === "men") ?? products.find((p) => p.category === "men")
  const womenImage = womenHero?.image || filteredProducts[0]?.image || "/placeholder.svg"
  const menImage = menHero?.image || filteredProducts[1]?.image || "/placeholder.svg"
  const newImage = filteredProducts.find((p) => p.isNew)?.image || filteredProducts[2]?.image || "/placeholder.svg"
  const newArrivals = filteredProducts.filter((product) => product.isNew).slice(0, 4)
  const bestSellers = filteredProducts.filter((product) => product.isBest).slice(0, 4)
  const moodBoards = [
    { title: "Soft Workday", note: "Clean tailoring, light knits, neutral accents.", href: "/women", image: filteredProducts[6]?.image || "/placeholder.svg" },
    { title: "Weekend Ease", note: "Relaxed layers for unhurried city days.", href: "/new-arrivals", image: filteredProducts[7]?.image || "/placeholder.svg" },
    { title: "After Hours", note: "Sharper silhouettes with quieter contrast.", href: "/men", image: filteredProducts[8]?.image || "/placeholder.svg" },
  ]
  const storyCards = [
    { eyebrow: "EDITORIAL STORY", title: "Quiet layers for brighter days.", copy: "A softer spring wardrobe built around movement, comfort, and repeated wear.", href: "/new-arrivals", image: filteredProducts[4]?.image || "/placeholder.svg" },
    { eyebrow: "LOOKBOOK NOTE", title: "Build outfits around one anchor piece.", copy: "Start with a jacket or knit, then keep the rest tonal and relaxed.", href: "/sale", image: filteredProducts[5]?.image || "/placeholder.svg" },
  ]
  const trustItems = ["Free returns", "24h dispatch", "Secure checkout", "Free shipping over $120"]
  const socialProof = ["4.8 average rating", "10k+ customers", "98% keep rate", "300+ reviews"]
  const fabricChips = ["Linen", "Cotton", "Knitwear", "Denim", "Silk Blend"]
  const priceRanges = ["Under $50", "$50 - $90", "$90 - $140", "$140+"]
  const asSeenIn = ["VOGUE", "ELLE", "GQ", "WHO WHAT WEAR", "INSTYLE"]
  const ecoIcons = ["Low impact dyes", "Plastic-free packing", "Mindful sourcing"]
  const palette = ["#F2E8D5", "#E5C7B5", "#C9B2A3", "#9E8C7D", "#6B5B4D"]
  const stylistSources = filteredProducts.slice(0, 4)
  const stylistBanners = [
    { label: "Stylist Note", title: "Soft workday layers", copy: "Tailored pants, relaxed knit, tonal shoes.", href: "/women", image: stylistSources[0]?.image || "/placeholder.svg" },
    { label: "Stylist Note", title: "Weekend ease", copy: "Jersey sets with quiet contrast.", href: "/new-arrivals", image: stylistSources[1]?.image || "/placeholder.svg" },
    { label: "Stylist Note", title: "Evening polish", copy: "Clean lines, minimal shine.", href: "/men", image: stylistSources[2]?.image || "/placeholder.svg" },
    { label: "Stylist Note", title: "Travel edit", copy: "Breathable fabrics, all-day comfort.", href: "/sale", image: stylistSources[3]?.image || "/placeholder.svg" },
  ]
  const accessoriesStrip = ["Soft scarves", "Minimal bags", "Fine jewelry", "Leather belts"]
  const saleProducts = filteredProducts.filter((product) => product.isSale).slice(0, 4)
  const editorsPick = filteredProducts.filter((product) => product.isBest || product.isNew).slice(0, 3)
  const shopTheLook = filteredProducts.slice(0, 3)
  const heroHighlights = [
    { label: "THIS WEEK", value: `${newArrivals.length} fresh drops` },
    { label: "BEST SELLERS", value: `${bestSellers.length} proven favorites` },
    { label: "SERVICE", value: "Free returns on eligible orders" },
  ]


  return (
    <main id="editorial-view" className="bg-white text-neutral-900">
      <section className="border-b border-neutral-200 bg-neutral-900 text-white">
        <div className="mx-auto flex max-w-[1220px] flex-wrap items-center justify-between gap-4 px-4 py-3 text-[10px] tracking-[0.1em] font-semibold md:px-8 lg:px-12">
          <p>SPRING SALE: 15% OFF SELECT STYLES</p>
          <div className="flex items-center gap-4 text-white/80">
            <span>ENDS IN 02:14:36</span>
            <Link to="/sale" className="transition-colors hover:text-white underline underline-offset-2">
              SHOP NOW
            </Link>
          </div>
        </div>
      </section>

      <section id="hero" className="reveal-up reveal-delay-2 px-4 pb-12 pt-10 md:px-8 md:pb-16 md:pt-14 lg:px-12">
        <div className="mx-auto max-w-[1220px]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="text-center lg:text-left">
              <p className="type-overline">NEW COLLECTION</p>
              <h1 className="type-display mt-3 text-[32px] md:text-[48px] lg:text-[56px] font-bold">
                Premium Fashion<br />for Modern Life
              </h1>
              <p className="type-body mt-4 max-w-xl md:text-[15px] lg:mx-0 mx-auto text-neutral-700">
                Discover our curated collection of timeless pieces designed for style and comfort. Free shipping on orders over $120.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4 lg:justify-start">
                <Link
                  to="/women"
                  className="hover-lift-soft min-h-[48px] w-full px-7 py-3.5 text-center border border-neutral-900 bg-neutral-900 text-[11px] tracking-[0.1em] font-bold text-white transition-all hover:bg-neutral-800 sm:w-auto"
                >
                  WOMEN&apos;S COLLECTION
                </Link>
                <Link
                  to="/men"
                  className="hover-lift-soft min-h-[46px] w-full px-6 py-3 text-center border border-neutral-900 text-[10px] tracking-[0.2em] text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white sm:w-auto sm:text-[11px]"
                >
                  SHOP MEN
                </Link>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[9px] tracking-[0.22em] text-neutral-500 lg:justify-start">
                {socialProof.map((item) => (
                  <span key={item} className="border border-neutral-300 bg-white px-2 py-1">{item.toUpperCase()}</span>
                ))}
              </div>
              <div className="ambient-panel mt-6 grid gap-2 border border-black/8 bg-[rgba(255,255,255,0.72)] p-3 backdrop-blur-sm sm:grid-cols-3">
                {heroHighlights.map((item) => (
                  <div key={item.label} className="hover-lift-soft border border-black/8 bg-[#fcfaf7] px-3 py-3 text-left">
                    <p className="text-[9px] tracking-[0.2em] text-neutral-500">{item.label}</p>
                    <p className="mt-2 text-[13px] leading-5 text-neutral-800">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="ambient-panel hero-drift relative overflow-hidden border border-neutral-200 bg-white shadow-[0_30px_80px_rgba(38,28,20,0.08)]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#fdf7f0] via-transparent to-[#efe6db]" />
              <div className="absolute -left-12 top-8 h-28 w-28 rounded-full bg-[#f2e4d8]/70 blur-3xl" />
              <div className="absolute -bottom-10 right-6 h-32 w-32 rounded-full bg-[#d8c0aa]/45 blur-3xl" />
              <img
                src={womenHero?.image || "/placeholder.svg"}
                alt={womenHero?.name || "Featured"}
                className="relative h-[360px] w-full object-cover object-top md:h-[460px]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              <div className="absolute inset-x-4 bottom-4 grid gap-3 md:grid-cols-[1fr_auto] md:items-end">
                <div className="text-white">
                  <p className="text-[9px] tracking-[0.24em] text-white/80">FEATURED</p>
                  <p className="mt-1 text-[14px] md:text-[16px]">{womenHero?.name}</p>
                  <p className="mt-1 max-w-sm text-[11px] leading-5 text-white/80">
                    A softer lead look built around clean texture, light layering, and easy repeat wear.
                  </p>
                </div>
                <div className="border border-white/20 bg-[rgba(20,18,15,0.5)] px-4 py-3 text-left text-white backdrop-blur-sm">
                  <p className="text-[8px] tracking-[0.24em] text-white/70">EDITOR'S NOTE</p>
                  <p className="mt-2 text-[12px] leading-5 text-white/90">
                    Start with one anchor piece, then keep the rest tonal and quiet.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-10 md:px-8 md:pb-12 lg:px-12">
        <div className="ambient-panel mx-auto grid max-w-[1220px] gap-4 border border-black/8 bg-[linear-gradient(135deg,#fbf7f0,rgba(255,255,255,0.9))] p-5 md:grid-cols-[1.1fr_0.9fr] md:p-7">
          <div>
            <p className="text-[10px] tracking-[0.22em] text-neutral-500">EDITORIAL COMPASS</p>
            <h2 className="mt-2 font-serif text-[1.9rem] leading-tight tracking-[-0.03em] text-neutral-900 md:text-[2.3rem]">
              Shop by feel, then narrow by fabric, fit, and finish.
            </h2>
            <p className="mt-3 max-w-2xl text-[13px] leading-7 text-neutral-600">
              The storefront now balances discovery with faster intent: browse mood-first, then jump into focused edits.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="hover-lift-soft border border-black/8 bg-white p-4">
              <p className="text-[9px] tracking-[0.2em] text-neutral-500">FABRICS IN FOCUS</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {fabricChips.map((chip) => (
                  <span key={chip} className="border border-neutral-200 bg-[#fbf8f3] px-2.5 py-1 text-[10px] tracking-[0.14em] text-neutral-700">
                    {chip.toUpperCase()}
                  </span>
                ))}
              </div>
            </div>
            <div className="hover-lift-soft border border-black/8 bg-white p-4">
              <p className="text-[9px] tracking-[0.2em] text-neutral-500">PRICE WINDOWS</p>
              <div className="mt-3 space-y-2">
                {priceRanges.map((range) => (
                  <div key={range} className="flex items-center justify-between border-b border-black/8 pb-2 text-[11px] text-neutral-700 last:border-b-0 last:pb-0">
                    <span>{range}</span>
                    <span className="text-neutral-400">Explore</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="collections" className="reveal-up reveal-delay-3 px-4 md:px-8 lg:px-12 pb-10 md:pb-12">
        <div className="mx-auto max-w-[1220px] grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          <Link to="/women" className="group border border-neutral-200 bg-white transition-colors hover:bg-[#f8f6f3]">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={womenImage}
                alt="Women"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                loading="lazy"
              />
            </div>
            <div className="p-6 md:p-8">
              <p className="text-[11px] tracking-[0.24em] text-neutral-500">CURATED CATEGORY</p>
              <h3 className="mt-2 text-2xl font-serif">Women</h3>
              <p className="mt-1 text-sm text-neutral-600">Knitwear, tops, soft tailored layers.</p>
            </div>
          </Link>
          <Link to="/men" className="group border border-neutral-200 bg-white transition-colors hover:bg-[#f8f6f3]">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={menImage}
                alt="Men"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                loading="lazy"
              />
            </div>
            <div className="p-6 md:p-8">
              <p className="text-[11px] tracking-[0.24em] text-neutral-500">CURATED CATEGORY</p>
              <h3 className="mt-2 text-2xl font-serif">Men</h3>
              <p className="mt-1 text-sm text-neutral-600">Relaxed utility, sharp daily staples.</p>
            </div>
          </Link>
          <Link to="/new-arrivals" className="group border border-neutral-200 bg-white transition-colors hover:bg-[#f8f6f3]">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={newImage}
                alt="New arrivals"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                loading="lazy"
              />
            </div>
            <div className="p-6 md:p-8">
              <p className="text-[11px] tracking-[0.24em] text-neutral-500">CURATED CATEGORY</p>
              <h3 className="mt-2 text-2xl font-serif">New Arrivals</h3>
              <p className="mt-1 text-sm text-neutral-600">Weekly edits, fresh campaign drops.</p>
            </div>
          </Link>
        </div>
      </section>

      <section className="pb-10 md:pb-12">
        <div className="w-full">
          <div className="mb-4 flex items-end justify-between px-4 md:px-8 lg:px-12">
            <div>
              <p className="text-[10px] tracking-[0.22em] text-neutral-500">STYLIST NOTES</p>
              <h3 className="mt-2 font-serif text-[1.8rem] text-neutral-900">Four ways to style the edit.</h3>
            </div>
            <Link to="/new-arrivals" className="text-[10px] tracking-[0.2em] text-neutral-600">
              VIEW ALL
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 px-4 sm:grid-cols-2 md:grid-cols-4 md:gap-4 md:px-8 lg:px-12">
            {stylistBanners.map((banner, index) => (
              <Link key={`${banner.title}-${index}`} to={banner.href} className="group border border-neutral-200 bg-white transition-colors hover:bg-[#faf7f2]">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={banner.image}
                    alt={banner.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="p-3">
                  <p className="text-[9px] tracking-[0.22em] text-neutral-500">{banner.label.toUpperCase()}</p>
                  <h4 className="mt-2 font-serif text-[1.1rem] text-neutral-900">{banner.title}</h4>
                  <p className="mt-2 text-[11px] text-neutral-600 line-clamp-2">{banner.copy}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="lookbook" className="px-4 md:px-8 lg:px-12 pb-10 md:pb-12">
        <div className="mx-auto max-w-[1220px] grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {shopTheLook.map((product) => (
            <article key={product.id} className="border border-neutral-200 bg-white p-5 md:p-6">
              <p className="text-[10px] tracking-[0.22em] text-neutral-500">SHOP THE LOOK</p>
              <h3 className="mt-2 font-serif text-[1.8rem] text-neutral-900 line-clamp-1">{product.name}</h3>
              <p className="mt-2 text-[13px] text-neutral-600 line-clamp-1">{product.description}</p>
              <div className="mt-4 space-y-3">
                <div className="overflow-hidden border border-neutral-200 bg-white">
                  <img src={product.image} alt={product.name} className="h-[220px] w-full object-cover object-top" loading="lazy" />
                </div>
                <div className="flex flex-col justify-between border border-neutral-200 bg-[#fbf8f3] p-4">
                  <div>
                    <p className="text-[9px] tracking-[0.22em] text-neutral-500">STYLE NOTES</p>
                    <p className="mt-2 text-[13px] text-neutral-700 line-clamp-1">
                      Pair with tonal knits and soft accessories for a clean seasonal edit.
                    </p>
                  </div>
                  <Link to={`/product/${product.id}`} className="mt-3 text-[10px] tracking-[0.2em] text-neutral-700 underline underline-offset-4">
                    VIEW PRODUCT
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {saleProducts.length > 0 && (
        <section className="pb-10 md:pb-12">
          <div className="w-full">
            <div className="flex items-end justify-between px-4 mb-4 md:mb-5 md:px-8 lg:px-12">
              <h3 className="text-xl md:text-2xl font-serif">On Sale</h3>
              <Link to="/sale" className="text-[11px] tracking-[0.24em] text-neutral-600">
                VIEW ALL
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 px-4 md:grid-cols-4 md:gap-4 md:px-8 lg:px-12">
              {saleProducts.map((product) => (
                <article key={product.id} className="border border-neutral-200 bg-white">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover object-top" loading="lazy" />
                  </div>
                  <div className="p-2.5">
                    <h4 className="text-[12px] leading-5 line-clamp-1">{product.name}</h4>
                    <p className="mt-1 text-[11px] tracking-[0.12em] text-neutral-600">${product.price.toFixed(2)}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <RecentlyViewedStrip />

      <div className="fixed bottom-[calc(env(safe-area-inset-bottom,0px)+70px)] inset-x-0 z-40 flex justify-center px-4 md:hidden">
        <Link
          to="/new-arrivals"
          className="w-full max-w-[420px] border border-neutral-900 bg-neutral-900 py-3 text-center text-[10px] tracking-[0.22em] text-white shadow-[0_10px_30px_rgba(0,0,0,0.12)]"
        >
          SHOP NEW ARRIVALS
        </Link>
      </div>

      <section className="px-4 md:px-8 lg:px-12 pb-10 md:pb-12">
        <div className="mx-auto max-w-[1220px] grid grid-cols-1 gap-4 lg:grid-cols-2">
          {storyCards.map((story) => (
            <article key={story.title} className="group border border-neutral-200 bg-white">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  loading="lazy"
                />
              </div>
              <div className="p-5 md:p-7">
                <p className="text-[10px] tracking-[0.22em] text-neutral-500">{story.eyebrow}</p>
                <h3 className="mt-2 font-serif text-[1.9rem] leading-tight text-neutral-900">{story.title}</h3>
                <p className="mt-3 max-w-lg text-[14px] leading-7 text-neutral-600">{story.copy}</p>
                <Link to={story.href} className="mt-6 inline-block text-[10px] tracking-[0.2em] underline underline-offset-4">
                  READ THE EDIT
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="mood" className="pb-10 md:pb-12">
        <div className="w-full">
          <div className="mb-4 flex items-end justify-between px-4 md:px-8 lg:px-12">
            <div>
              <p className="text-[10px] tracking-[0.22em] text-neutral-500">SHOP BY MOOD</p>
              <h3 className="mt-2 font-serif text-[2rem] text-neutral-900">Pick the feeling first.</h3>
            </div>
            <Link to="/new-arrivals" className="hidden text-[10px] tracking-[0.2em] text-neutral-600 md:block">
              SEE FULL EDIT
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 px-4 md:grid-cols-3 md:gap-4 md:px-8 lg:px-12">
            {moodBoards.map((mood, index) => (
              <Link key={mood.title} to={mood.href} className="group border border-neutral-200 bg-white transition-colors hover:bg-[#faf7f2]">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={mood.image}
                    alt={mood.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[9px] tracking-[0.18em] text-neutral-500">{`0${index + 1}`}</p>
                  <h4 className="mt-2 font-serif text-[1.35rem] text-neutral-900">{mood.title}</h4>
                  <p className="mt-2 text-[12px] leading-5 text-neutral-600">{mood.note}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="arrivals" className="pb-10 md:pb-12">
        <div className="w-full">
          <div className="flex items-end justify-between px-4 mb-4 md:mb-5 md:px-8 lg:px-12">
            <h3 className="text-xl md:text-2xl font-serif">New Arrivals</h3>
            <Link to="/new-arrivals" className="text-[11px] tracking-[0.24em] text-neutral-600">
              VIEW ALL
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 px-4 md:grid-cols-4 md:gap-4 md:px-8 lg:px-12">
            {newArrivals.map((product) => (
              <article key={product.id} className="border border-neutral-200 bg-white">
                <div className="aspect-[3/4] overflow-hidden">
                  <img src={product.image || "/placeholder.svg"} alt={product.name} className="h-full w-full object-cover object-top" loading="lazy" />
                </div>
                <div className="p-2.5">
                  <h4 className="text-[12px] leading-5 line-clamp-1">{product.name}</h4>
                  <p className="mt-1 text-[11px] tracking-[0.12em] text-neutral-600">${product.price.toFixed(2)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="best" className="pb-12 md:pb-14">
        <div className="w-full">
          <div className="flex items-end justify-between px-4 mb-4 md:mb-5 md:px-8 lg:px-12">
            <h3 className="text-xl md:text-2xl font-serif">Best Sellers</h3>
            <Link to="/women" className="text-[11px] tracking-[0.24em] text-neutral-600">
              DISCOVER
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 px-2 sm:px-4 md:px-8 lg:px-12">
            {bestSellers.map((product) => (
              <article key={product.id} className="border border-neutral-200 bg-white">
                <div className="aspect-[3/4] overflow-hidden bg-neutral-100">
                  <img src={product.image || "/placeholder.svg"} alt={product.name} className="h-full w-full object-cover object-top" loading="lazy" />
                </div>
                <div className="p-3">
                  <h4 className="text-sm leading-5">{product.name}</h4>
                  <p className="mt-1 text-xs tracking-[0.12em] text-neutral-600">${product.price.toFixed(2)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
