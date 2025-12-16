export default function Navbar() {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-(--color-primary)/20 px-10 py-3 bg-(--color-background-light) sticky top-0 z-10">
      <label className="flex flex-col min-w-40 !h-10 max-w-64">
        <div className="flex w-full flex-1 items-stretch rounded-full h-full">
          <div className="text-(--color-text-light) flex bg-(--color-primary)/10 items-center justify-center pl-4 rounded-l-full border-r-0">
            <span className="material-symbols-outlined">search</span>
          </div>
          <input
            className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-full text-(--color-text-dark) focus:outline-0 focus:ring-2 focus:ring-(--color-primary) border-none bg-(--color-primary)/10 h-full placeholder:text-(--color-text-light) px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
            placeholder="Search products..."
          />
        </div>
      </label>
      <div className="flex flex-1 justify-end gap-4 items-center">
        <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full size-10 bg-(--color-primary)/10 text-(--color-text-dark) hover:bg-(--color-primary)/20 transition-colors">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 bg-gradient-to-br from-sky-400 to-blue-500" />
      </div>
    </header>
  )
}
