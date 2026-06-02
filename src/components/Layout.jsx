import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'

function Layout() {
  return (
    <div className="app-shell">
      <Navbar />
      <Outlet />
    </div>
  )
}

export default Layout
