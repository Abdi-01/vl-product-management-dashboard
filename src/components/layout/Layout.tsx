import { Outlet } from "react-router-dom"
import Sidebar from "./Sidebar"
import Navbar from "./Navbar"
import Footer from "./Footer"

export default function Layout() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-(--color-background-light)">
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 flex flex-col">
          <Navbar />
          <div className="p-10">
            <Outlet />
          </div>
          <Footer />
        </main>
      </div>
    </div>
  )
}
