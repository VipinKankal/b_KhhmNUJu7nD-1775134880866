import { Skeleton } from "components/ui/skeleton"

export function HeaderSkeleton() {
  return (
    <div className="border-b border-black/8 bg-[#fbf8f3] px-4 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-9 w-44" />
        <Skeleton className="h-6 w-24" />
      </div>
    </div>
  )
}

export function ProductGridSkeleton() {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 md:grid-cols-4">
      {Array.from({ length: 8 }).map((_, idx) => (
        <div key={idx} className="space-y-2">
          <Skeleton className="aspect-[3/4] w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-3 w-20" />
        </div>
      ))}
    </div>
  )
}

export function ProductDetailSkeleton() {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 lg:grid-cols-2">
      <Skeleton className="aspect-[3/4] w-full" />
      <div className="space-y-4">
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-5 w-1/3" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    </div>
  )
}
