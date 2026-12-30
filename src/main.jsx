import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Link, Outlet, ScrollRestoration } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Ad from './pages/Ad.jsx'
import Contact from './pages/Contact.jsx'
import Rights from './pages/Rights.jsx'
import './index.scss'

function Shell() {
  return (
    <>
      <header>
        <Link to="/" className="name">Adstalgia</Link>
        <nav><Link to="/contact">Contact</Link> <Link to="/rights">Rights</Link></nav>
      </header>
      <p className="notice">Early version. Every ad shown is a placeholder.</p>
      <main><Outlet /></main>
      <footer>
        Have an ad that’s not listed? <Link to="/contact">Send it in</Link>.
      </footer>
      <ScrollRestoration />
    </>
  )
}

const router = createBrowserRouter(
  [{
    element: <Shell />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/ads/:slug', element: <Ad /> },
      { path: '/contact', element: <Contact /> },
      { path: '/rights', element: <Rights /> },
      { path: '*', element: <p>That page isn’t here. <Link to="/">See the ads</Link>.</p> },
    ],
  }],
  { basename: import.meta.env.BASE_URL },
)

createRoot(document.getElementById('root')).render(<RouterProvider router={router} />)
