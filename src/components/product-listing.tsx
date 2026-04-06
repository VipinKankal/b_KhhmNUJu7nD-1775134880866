"use client"

import { useEffect, useMemo, useState } from "react"
import {
  ArrowUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  LayoutGrid,
  SlidersHorizontal,
  X,
} from "lucide-react"
import { useLocation, useNavigate, useSearchParams } from "react-router-dom"
import type { Product } from "data/products"
import { ProductCard } from "./product-card"

interface ProductListingProps {
  products: Product[]
  title: string
  showFilters?: boolean
  initialQuery?: string
  fineTune390?: boolean
}

const sortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Best Sellers", value: "best" },
]

const subcategories = ["All", "Outer", "Knitwear", "Top", "Shirt", "Pants", "Skirt"]

export function ProductListing({
  products,
  title,
  showFilters = true,
  initialQuery = "",
  fineTune390 = false,
}: ProductListingProps) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [searchParams] = useSearchParams()
  const initialCategory = searchParams.get("category") ?? "All"
  const initialSort = searchParams.get("sort") ?? "newest"
  const initialView = searchParams.get("view") === "2" ? 2 : 4
  const initialPage = Math.max(1, Number(searchParams.get("page") ?? "1") || 1)
  const initialMode = searchParams.get("mode") === "infinite" ? "infinite" : "pages"
  const initialDensity = searchParams.get("density") === "compact" ? "compact" : "comfortable"

  const [sortBy, setSortBy] = useState(initialSort)
  const [gridCols, setGridCols] = useState<2 | 4>(initialView)
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [currentPage, setCurrentPage] = useState(initialPage)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [listingMode, setListingMode] = useState<"pages" | "infinite">(initialMode)
  const [density, setDensity] = useState<"comfortable" | "compact">(initialDensity)
  const [itemsToShow, setItemsToShow] = useState(initialView === 4 ? 8 : 6)
  const [isLoading, setIsLoading] = useState(true)
  const normalizedQuery = initialQuery.trim().toLowerCase()

  useEffect(() => {
    setSelectedCategory(searchParams.get("category") ?? "All")
    setSortBy(searchParams.get("sort") ?? "newest")
    setGridCols(searchParams.get("view") === "2" ? 2 : 4)
    setCurrentPage(Math.max(1, Number(searchParams.get("page") ?? "1") || 1))
    setListingMode(searchParams.get("mode") === "infinite" ? "infinite" : "pages")
    setDensity(searchParams.get("density") === "compact" ? "compact" : "comfortable")
  }, [searchParams, initialQuery])

  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => setIsLoading(false), 300)
    return () => clearTimeout(timer)
  }, [selectedCategory, sortBy, gridCols, listingMode, density, normalizedQuery])

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 520)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString())

    if (selectedCategory !== "All") params.set("category", selectedCategory)
    else params.delete("category")

    if (sortBy !== "newest") params.set("sort", sortBy)
    else params.delete("sort")

    if (gridCols !== 4) params.set("view", String(gridCols))
    else params.delete("view")

    if (currentPage > 1) params.set("page", String(currentPage))
    else params.delete("page")

    if (listingMode !== "pages") params.set("mode", listingMode)
    else params.delete("mode")

    if (density !== "comfortable") params.set("density", density)
    else params.delete("density")

    const next = params.toString()
    navigate(next ? `${pathname}?${next}` : pathname, { replace: true })
  }, [currentPage, density, gridCols, listingMode, pathname, navigate, searchParams, selectedCategory, sortBy])

  const sortedProducts = useMemo(() => {
    const filteredProducts = products.filter((product) => {
      const matchesQuery =
        !normalizedQuery ||
        `${product.name} ${product.description} ${product.subcategory} ${product.category}`
          .toLowerCase()
          .includes(normalizedQuery)
      const matchesCategory =
        selectedCategory === "All" ||
        product.subcategory.toLowerCase() === selectedCategory.toLowerCase().replace("/", "-")

      return matchesCategory && matchesQuery
    })

    return [...filteredProducts].sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price
        case "price-desc":
          return b.price - a.price
        case "best":
          return (b.isBest ? 1 : 0) - (a.isBest ? 1 : 0)
        default:
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
      }
    })
  }, [normalizedQuery, products, selectedCategory, sortBy])

  const categoryCounts = useMemo(() => {
    return subcategories.reduce<Map<string, number>>((acc, category) => {
      const count =
        category === "All"
          ? products.filter((product) =>
              !normalizedQuery ||
              `${product.name} ${product.description} ${product.subcategory} ${product.category}`
                .toLowerCase()
                .includes(normalizedQuery),
            ).length
          : products.filter(
              (product) =>
                product.subcategory.toLowerCase() === category.toLowerCase().replace("/", "-") &&
                (!normalizedQuery ||
                  `${product.name} ${product.description} ${product.subcategory} ${product.category}`
                    .toLowerCase()
                    .includes(normalizedQuery)),
            ).length
      acc.set(category, count)
      return acc
    }, new Map<string, number>())
  }, [normalizedQuery, products])

  const activeFilterChips = useMemo(() => {
    const active: { key: string; label: string; onClear: () => void }[] = []
    if (selectedCategory !== "All") active.push({ key: "category", label: selectedCategory, onClear: () => setSelectedCategory("All") })
    if (sortBy !== "newest") {
      active.push({
        key: "sort",
        label: sortOptions.find((option) => option.value === sortBy)?.label ?? sortBy,
        onClear: () => setSortBy("newest"),
      })
    }
    if (gridCols !== 4) active.push({ key: "view", label: "2-column view", onClear: () => setGridCols(4) })
    if (listingMode !== "pages") active.push({ key: "mode", label: "Infinite mode", onClear: () => setListingMode("pages") })
    if (density !== "comfortable") active.push({ key: "density", label: "Compact density", onClear: () => setDensity("comfortable") })
    return active
  }, [density, gridCols, listingMode, selectedCategory, sortBy])

  const productsPerPage = gridCols === 4 ? 8 : 6
  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / productsPerPage))
  const clampedPage = Math.min(currentPage, totalPages)
  const paginatedProducts = sortedProducts.slice((clampedPage - 1) * productsPerPage, clampedPage * productsPerPage)
  const displayedProducts = listingMode === "infinite" ? sortedProducts.slice(0, itemsToShow) : paginatedProducts

  useEffect(() => {
    setCurrentPage(1)
    setItemsToShow(gridCols === 4 ? 8 : 6)
  }, [selectedCategory, sortBy, gridCols, listingMode, density, normalizedQuery])

  const clearAllFilters = () => {
    setSelectedCategory("All")
    setSortBy("newest")
    setGridCols(4)
    setCurrentPage(1)
    setListingMode("pages")
    setDensity("comfortable")
    setItemsToShow(8)
  }

  const resultDescriptor = normalizedQuery
    ? `Results for "${initialQuery.trim()}"`
    : selectedCategory !== "All"
      ? `${selectedCategory} selection`
      : "Entire edit"

  return (
    <div className="min-h-screen bg-[#fdfbf8]">
      <div className={`border-b border-black/8 bg-[linear-gradient(180deg,#ffffff,rgba(252,249,244,0.9))] px-4 md:px-8 md:py-8 ${fineTune390 ? "py-2" : "py-3"}`}>
        <div className="mx-auto max-w-7xl">
          <p className="mb-1 text-[9px] tracking-[0.18em] text-neutral-500 md:hidden">{title.toUpperCase()}</p>
          <p className="type-overline hidden text-center md:block">CURATED COLLECTION</p>
          <h1 className="type-display hidden text-center md:mt-2 md:block">{title}</h1>
          <p className="type-body mx-auto mt-3 hidden max-w-2xl text-center md:mt-3 md:block">
            Browse a softer storefront edit with calmer filters, cleaner product spacing, and a fashion-first presentation.
          </p>
          <p className={`text-[9px] tracking-[0.14em] text-neutral-500 md:mt-3 md:mb-0 md:text-center md:text-sm ${fineTune390 ? "mb-0.5" : "mb-2"}`}>
            {sortedProducts.length} products
          </p>
          <div className="mx-auto mt-3 grid max-w-3xl gap-2 md:mt-6 md:grid-cols-3">
            <div className="border border-black/8 bg-white/80 px-3 py-3 text-center">
              <p className="text-[8px] tracking-[0.18em] text-neutral-500 md:text-[9px]">VIEW</p>
              <p className="mt-1 text-[12px] text-neutral-800 md:text-[13px]">{resultDescriptor}</p>
            </div>
            <div className="border border-black/8 bg-white/80 px-3 py-3 text-center">
              <p className="text-[8px] tracking-[0.18em] text-neutral-500 md:text-[9px]">SORTING</p>
              <p className="mt-1 text-[12px] text-neutral-800 md:text-[13px]">
                {sortOptions.find((option) => option.value === sortBy)?.label ?? "Newest"}
              </p>
            </div>
            <div className="border border-black/8 bg-white/80 px-3 py-3 text-center">
              <p className="text-[8px] tracking-[0.18em] text-neutral-500 md:text-[9px]">LAYOUT</p>
              <p className="mt-1 text-[12px] text-neutral-800 md:text-[13px]">
                {gridCols === 4 ? "Expanded grid" : "Focused grid"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {showFilters && (
        <>
          <div className="sticky top-[108px] z-30 hidden border-b border-black/8 bg-[rgba(255,252,248,0.96)] shadow-[0_6px_20px_rgba(17,15,12,0.04)] backdrop-blur md:block">
            <div className="mx-auto max-w-7xl px-4 md:px-8">
              <div className="flex items-center justify-between py-2.5">
                <div className="flex items-center gap-4">
                  {subcategories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`border-b px-0.5 pb-1 text-[10px] tracking-[0.18em] transition-colors ${
                        selectedCategory === category
                          ? "border-neutral-900 text-neutral-900"
                          : "border-transparent text-neutral-500 hover:text-neutral-900"
                      }`}
                    >
                      {category.toUpperCase()} ({categoryCounts.get(category) ?? 0})
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 border-r border-black/8 pr-3">
                    <button
                      type="button"
                      onClick={() => setDensity("comfortable")}
                      className={`px-2 py-1 text-[9px] tracking-[0.14em] ${density === "comfortable" ? "bg-white text-neutral-900" : "text-neutral-500 hover:text-neutral-900"}`}
                    >
                      COZY
                    </button>
                    <button
                      type="button"
                      onClick={() => setDensity("compact")}
                      className={`px-2 py-1 text-[9px] tracking-[0.14em] ${density === "compact" ? "bg-white text-neutral-900" : "text-neutral-500 hover:text-neutral-900"}`}
                    >
                      COMPACT
                    </button>
                  </div>

                  <div className="flex items-center gap-1 border-r border-black/8 pr-3">
                    <button
                      type="button"
                      onClick={() => setGridCols(4)}
                      className={`rounded p-1 ${gridCols === 4 ? "bg-white" : "hover:bg-white/70"}`}
                    >
                      <Grid3X3 size={16} className="text-neutral-600" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setGridCols(2)}
                      className={`rounded p-1 ${gridCols === 2 ? "bg-white" : "hover:bg-white/70"}`}
                    >
                      <LayoutGrid size={16} className="text-neutral-600" />
                    </button>
                  </div>

                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="cursor-pointer appearance-none bg-transparent pr-5 text-[11px] tracking-[0.16em] text-neutral-700 focus:outline-none"
                    >
                      {sortOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={13} className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-neutral-500" />
                  </div>

                  <button
                    type="button"
                    onClick={() => setListingMode((value) => (value === "pages" ? "infinite" : "pages"))}
                    className="border border-black/8 px-2 py-1 text-[9px] tracking-[0.14em] text-neutral-700"
                  >
                    {listingMode === "pages" ? "PAGES" : "INFINITE"}
                  </button>

                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="border border-black/8 px-2.5 py-1 text-[9px] tracking-[0.14em] text-neutral-700 transition-colors hover:border-neutral-900"
                  >
                    RESET
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className={`sticky z-30 border-b border-black/8 bg-[rgba(255,252,248,0.96)] backdrop-blur md:hidden ${fineTune390 ? "top-[58px]" : "top-[60px]"}`}>
            <div className={`flex items-center justify-between px-4 ${fineTune390 ? "py-[2px]" : "py-1.5"}`}>
              <button
                type="button"
                onClick={() => setShowMobileFilters(true)}
                className={`flex items-center gap-2 text-[10px] tracking-[0.14em] text-neutral-700 ${fineTune390 ? "min-h-[30px]" : "min-h-[34px]"}`}
              >
                <SlidersHorizontal size={18} />
                Filter & Sort
                {activeFilterChips.length > 0 && (
                  <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-neutral-900 px-1 text-[9px] text-white">
                    {activeFilterChips.length}
                  </span>
                )}
              </button>
              <span className="text-[9px] tracking-[0.1em] text-neutral-500">
                {sortedProducts.length} items | {sortOptions.find((option) => option.value === sortBy)?.label ?? "Newest"}
              </span>
            </div>
          </div>

          {showMobileFilters && (
            <div className="fixed inset-0 z-50 md:hidden">
              <div className="absolute inset-0 bg-black/50" onClick={() => setShowMobileFilters(false)} />
              <div className="absolute bottom-0 left-0 right-0 max-h-[82vh] overflow-y-auto border-t border-black/8 bg-[rgba(255,252,248,0.99)]">
                <div className="flex items-center justify-between border-b border-black/8 p-4">
                  <h3 className="font-medium">Filter & Sort</h3>
                  <button type="button" className="p-1" onClick={() => setShowMobileFilters(false)}>
                    <X size={20} />
                  </button>
                </div>

                <div className="p-4 pb-24">
                  <h4 className="mb-3 text-sm font-medium">Category</h4>
                  <div className="flex flex-col gap-2">
                    {subcategories.map((category) => (
                      <button
                        type="button"
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`flex items-center justify-between border px-3 py-2.5 text-left text-sm ${
                          selectedCategory === category
                            ? "border-neutral-900 bg-[#fcf7f0] text-neutral-900"
                            : "border-black/8 bg-white text-neutral-600"
                        }`}
                      >
                        <span>{category}</span>
                        <span className="text-[11px] text-neutral-500">{categoryCounts.get(category) ?? 0}</span>
                      </button>
                    ))}
                  </div>

                  <div className="mt-5 border-t border-black/8 pt-4">
                    <h4 className="mb-3 text-sm font-medium">Sort By</h4>
                    <div className="flex flex-col gap-2">
                      {sortOptions.map((option) => (
                        <button
                          type="button"
                          key={option.value}
                          onClick={() => setSortBy(option.value)}
                          className={`border px-3 py-2.5 text-left text-sm ${
                            sortBy === option.value
                              ? "border-neutral-900 bg-[#fcf7f0] text-neutral-900"
                              : "border-black/8 bg-white text-neutral-600"
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 border-t border-black/8 pt-4">
                    <h4 className="mb-3 text-sm font-medium">View</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setGridCols(4)}
                        className={`border px-3 py-2.5 text-[10px] tracking-[0.16em] ${
                          gridCols === 4 ? "border-neutral-900 bg-[#fcf7f0] text-neutral-900" : "border-black/8 bg-white text-neutral-600"
                        }`}
                      >
                        4 COLUMN
                      </button>
                      <button
                        type="button"
                        onClick={() => setGridCols(2)}
                        className={`border px-3 py-2.5 text-[10px] tracking-[0.16em] ${
                          gridCols === 2 ? "border-neutral-900 bg-[#fcf7f0] text-neutral-900" : "border-black/8 bg-white text-neutral-600"
                        }`}
                      >
                        2 COLUMN
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-black/8 pt-4">
                    <h4 className="mb-3 text-sm font-medium">Density</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setDensity("comfortable")}
                        className={`border px-3 py-2.5 text-[10px] tracking-[0.16em] ${
                          density === "comfortable" ? "border-neutral-900 bg-[#fcf7f0] text-neutral-900" : "border-black/8 bg-white text-neutral-600"
                        }`}
                      >
                        COZY
                      </button>
                      <button
                        type="button"
                        onClick={() => setDensity("compact")}
                        className={`border px-3 py-2.5 text-[10px] tracking-[0.16em] ${
                          density === "compact" ? "border-neutral-900 bg-[#fcf7f0] text-neutral-900" : "border-black/8 bg-white text-neutral-600"
                        }`}
                      >
                        COMPACT
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-black/8 pt-4">
                    <h4 className="mb-3 text-sm font-medium">Mode</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setListingMode("pages")}
                        className={`border px-3 py-2.5 text-[10px] tracking-[0.16em] ${
                          listingMode === "pages" ? "border-neutral-900 bg-[#fcf7f0] text-neutral-900" : "border-black/8 bg-white text-neutral-600"
                        }`}
                      >
                        PAGES
                      </button>
                      <button
                        type="button"
                        onClick={() => setListingMode("infinite")}
                        className={`border px-3 py-2.5 text-[10px] tracking-[0.16em] ${
                          listingMode === "infinite" ? "border-neutral-900 bg-[#fcf7f0] text-neutral-900" : "border-black/8 bg-white text-neutral-600"
                        }`}
                      >
                        INFINITE
                      </button>
                    </div>
                  </div>
                </div>

                <div className="sticky bottom-0 grid grid-cols-2 gap-px border-t border-black/8 bg-black/8">
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="bg-white px-4 py-3 text-[10px] tracking-[0.16em] text-neutral-700"
                  >
                    CLEAR
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowMobileFilters(false)}
                    className="bg-neutral-900 px-4 py-3 text-[10px] tracking-[0.16em] text-white"
                  >
                    APPLY
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      <div className={`mx-auto max-w-7xl px-4 md:px-8 md:py-10 lg:px-12 ${fineTune390 ? "py-2.5" : "py-4"}`}>
        <div className={`mb-3 flex items-center justify-between border-b border-black/8 pb-2 ${fineTune390 ? "" : "md:mb-4"}`}>
          <p className="text-[10px] tracking-[0.1em] text-neutral-500 md:text-[12px]">
            {normalizedQuery ? `Showing matches for "${initialQuery.trim()}".` : `Total ${sortedProducts.length} results.`}
          </p>
          <p className="hidden text-[10px] tracking-[0.16em] text-neutral-500 md:block">
            SORT: {(sortOptions.find((option) => option.value === sortBy)?.label ?? "Newest").toUpperCase()}
          </p>
        </div>

        {activeFilterChips.length > 0 && (
          <div className="mb-5 flex flex-wrap items-center gap-2 border-b border-black/8 pb-4">
            {activeFilterChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={chip.onClear}
                className="inline-flex items-center gap-2 rounded-full border border-[#d7c8b9] bg-white px-3 py-1 text-[9px] tracking-[0.16em] text-neutral-700 transition-colors hover:border-neutral-900"
              >
                <span>{chip.label.toUpperCase()}</span>
                <X size={11} />
              </button>
            ))}
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-[10px] tracking-[0.18em] text-[#aa655c] underline underline-offset-4 transition-colors hover:text-[#8e4e46]"
            >
              CLEAR ALL
            </button>
          </div>
        )}

        {sortedProducts.length > 0 ? (
          <>
            <div
              className={`grid ${
                density === "compact" ? "gap-3 md:gap-4" : "gap-3.5 md:gap-6"
              } ${
                gridCols === 4
                  ? "grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                  : "grid-cols-1 min-[390px]:grid-cols-2 md:grid-cols-2"
              }`}
            >
              {isLoading
                ? Array.from({ length: gridCols === 4 ? 8 : 6 }).map((_, index) => (
                    <div key={`skeleton-${index}`} className="border border-black/8 bg-white">
                      <div className="aspect-[3/4] bg-neutral-100" />
                      <div className="space-y-2 p-3">
                        <div className="h-3 w-3/4 bg-neutral-100" />
                        <div className="h-2.5 w-1/2 bg-neutral-100" />
                        <div className="h-2.5 w-2/3 bg-neutral-100" />
                      </div>
                    </div>
                  ))
                : displayedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      id={product.id}
                      name={product.name}
                      price={product.price}
                      originalPrice={product.originalPrice}
                      image={product.image}
                      isBest={product.isBest}
                      isNew={product.isNew}
                      isSale={product.isSale}
                    />
                  ))}
            </div>

            {listingMode === "pages" && totalPages > 1 && (
              <div className="mt-5 flex items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setCurrentPage((value) => Math.max(1, value - 1))}
                  disabled={clampedPage === 1}
                  className="inline-flex items-center gap-1 border border-black/8 px-3 py-1.5 text-[9px] tracking-[0.16em] text-neutral-600 transition-colors hover:border-neutral-900 hover:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronLeft size={12} />
                  PREV
                </button>
                <span className="text-[10px] tracking-[0.16em] text-neutral-500">
                  PAGE {clampedPage} / {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => setCurrentPage((value) => Math.min(totalPages, value + 1))}
                  disabled={clampedPage === totalPages}
                  className="inline-flex items-center gap-1 border border-black/8 px-3 py-1.5 text-[9px] tracking-[0.16em] text-neutral-600 transition-colors hover:border-neutral-900 hover:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  NEXT
                  <ChevronRight size={12} />
                </button>
              </div>
            )}

            {listingMode === "infinite" && displayedProducts.length < sortedProducts.length && (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => setItemsToShow((value) => value + (gridCols === 4 ? 8 : 6))}
                  className="border border-black/8 bg-white px-5 py-3 text-[10px] tracking-[0.16em] text-neutral-700 transition-colors hover:border-neutral-900"
                >
                  LOAD MORE
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="border border-black/8 bg-[linear-gradient(180deg,#fffdf9,#fbf7f0)] px-6 py-20 text-center">
            <p className="text-[10px] tracking-[0.2em] text-neutral-500">NO MATCHES YET</p>
            <h3 className="mt-2 font-serif text-[1.8rem] text-neutral-900">Try a broader edit.</h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-neutral-600">
              {normalizedQuery
                ? `No pieces matched "${initialQuery.trim()}" with the current filter mix.`
                : "We could not find any matches for that filter set."}
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-6 border border-black/8 bg-white px-4 py-2 text-[10px] tracking-[0.2em] text-neutral-700 transition-colors hover:border-neutral-900"
            >
              RESET FILTERS
            </button>
          </div>
        )}
      </div>

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-[calc(env(safe-area-inset-bottom,0px)+74px)] right-4 z-30 border border-black/8 bg-white px-3 py-2 text-[10px] tracking-[0.16em] text-neutral-700 shadow-[0_6px_20px_rgba(17,15,12,0.08)] transition-colors hover:border-neutral-900 md:bottom-4"
        >
          <span className="inline-flex items-center gap-1.5">
            <ArrowUp size={12} />
            TOP
          </span>
        </button>
      )}
    </div>
  )
}
