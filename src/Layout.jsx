import { Outlet } from 'react-router'
import Header from './Components/Header/Header.jsx'
import Footer from './Components/Footer/Footer.jsx'

function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout