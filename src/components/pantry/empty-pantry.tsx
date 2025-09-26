import { PackageOpen } from "lucide-react"

export function EmptyPantry() {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
        <PackageOpen className="h-10 w-10 text-secondary-foreground" />
      </div>
      <h3 className="mt-6 text-xl font-semibold">Your Pantry is Empty</h3>
      <p className="mt-2 text-muted-foreground">
        Get started by adding your first food item.
      </p>
    </div>
  )
}
