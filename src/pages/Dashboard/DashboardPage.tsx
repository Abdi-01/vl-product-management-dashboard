export default function DashboardPage() {
  return (
    <div>
      <div className="flex flex-wrap justify-between gap-3 pb-6">
        <h1 className="text-(--color-text-dark) text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">
          Dashboard
        </h1>
      </div>
      <div className="bg-white rounded-lg p-8 shadow-sm">
        <p className="text-(--color-text-light) text-lg">
          Welcome to the Product Management Dashboard. Navigate to Products to manage your inventory.
        </p>
      </div>
    </div>
  )
}
