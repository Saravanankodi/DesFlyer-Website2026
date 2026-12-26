// import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
// import { useEffect, useState } from 'react'

// import Navbar from './components/layout/Navbar'
// import Footer from './components/layout/Footer'
// import Chatbot from './components/Chatbot'
// import LoadingScreen from './components/LoadingScreen'

// import Home from './pages/Home'
// import About from './pages/About'
// import Services from './pages/Services'
// import Portfolio from './pages/Portfolio'
// import Products from './pages/Products'
// import Contact from './pages/Contact'

// import InternshipPage from './pages/opportunities/InternshipPage'
// import JobsPage from './pages/opportunities/JobsPage'

// import Admin from './pages/Admin'
// import NotFound from './pages/NotFound'

// import DigitalMuseum from './components/DigitalMuseum'
// import AnalyticsTracker from './analytics/AnalyticsTracker'


// function ScrollToTop() {
//   const { pathname, hash } = useLocation()

//   useEffect(() => {
//     if (hash) {
//       const element = document.getElementById(hash.slice(1))

//       if (element) {
//         element.scrollIntoView({
//           behavior: 'smooth',
//           block: 'start',
//         })
//         return
//       }
//     }

//     window.scrollTo(0, 0)
//   }, [pathname, hash])

//   return null
// }


// function SiteLayout({ children }) {
//   return (
//     <div className="min-h-screen flex flex-col">
//       <Navbar />

//       <main className="flex-1">
//         {children}
//       </main>

//       <Footer />
//       <Chatbot />
//     </div>
//   )
// }


// export default function App() {
//   const location = useLocation()
//   const navigate = useNavigate()

//   const isAdminRoute = location.pathname.startsWith('/admin')

//   const [showLoader, setShowLoader] = useState(
//     () => !isAdminRoute
//   )

//   useEffect(() => {
//     if (isAdminRoute) {
//       setShowLoader(false)
//     }
//   }, [isAdminRoute])

//   const handleIntroComplete = () => {
//     setShowLoader(false)

//     // After the intro, go to the Home page Hero section.
//     if (location.pathname !== '/') {
//       navigate('/', { replace: true })
//     } else {
//       window.scrollTo({
//         top: 0,
//         behavior: 'instant',
//       })
//     }
//   }

//   return (
//     <>
//       {showLoader && !isAdminRoute && (
//         <LoadingScreen onComplete={handleIntroComplete} />
//       )}

//       <AnalyticsTracker />
//       <ScrollToTop />

//       <Routes>
//         <Route
//           path="/admin/*"
//           element={<Admin />}
//         />

//         <Route
//           path="*"
//           element={
//             <SiteLayout>
//               <Routes>
//                 <Route path="/" element={<Home />} />
//                 <Route path="/about" element={<About />} />
//                 <Route path="/services" element={<Services />} />
//                 <Route path="/portfolio" element={<Portfolio />} />
//                 <Route path="/products" element={<Products />} />
//                 <Route path="/contact" element={<Contact />} />

//                 <Route
//                   path="/opportunities/internship"
//                   element={<InternshipPage />}
//                 />

//                 <Route
//                   path="/opportunities/jobs"
//                   element={<JobsPage />}
//                 />

//                 <Route
//                   path="/careers"
//                   element={
//                     <Navigate
//                       to="/opportunities/jobs"
//                       replace
//                     />
//                   }
//                 />

//                 <Route
//                   path="/internship"
//                   element={
//                     <Navigate
//                       to="/opportunities/internship"
//                       replace
//                     />
//                   }
//                 />

//                 <Route path="/museum" element={<DigitalMuseum />} />


//                 <Route path="*" element={<NotFound />} />
//               </Routes>
//             </SiteLayout>
//           }
//         />
//       </Routes>
//     </>
//   )
// }



import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Chatbot from './components/Chatbot'
import LoadingScreen from './components/LoadingScreen'

import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Portfolio from "./pages/Portfolio";
import Products from './pages/Products'
import Contact from './pages/Contact'

import InternshipPage from './pages/opportunities/InternshipPage'
import JobsPage from './pages/opportunities/JobsPage'

import Admin from './pages/Admin'
import NotFound from './pages/NotFound'

import DigitalMuseum from './components/DigitalMuseum'


function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.slice(1))

      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
        return
      }
    }

    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}


function SiteLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {children}
      </main>

      <Footer />
      <Chatbot />
    </div>
  )
}


export default function App() {
  const location = useLocation()
  const navigate = useNavigate()

  const isAdminRoute = location.pathname.startsWith('/admin')

  const [showLoader, setShowLoader] = useState(
    () => !isAdminRoute
  )

  useEffect(() => {
    if (isAdminRoute) {
      setShowLoader(false)
    }
  }, [isAdminRoute])

  const handleIntroComplete = () => {
    setShowLoader(false)

    // After the intro, go to the Home page Hero section.
    if (location.pathname !== '/') {
      navigate('/', { replace: true })
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'instant',
      })
    }
  }

  return (
    <>
      {showLoader && !isAdminRoute && (
        <LoadingScreen onComplete={handleIntroComplete} />
      )}

      <ScrollToTop />

      <Routes>
        <Route
          path="/admin/*"
          element={<Admin />}
        />

        <Route
          path="*"
          element={
            <SiteLayout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/products" element={<Products />} />
                <Route path="/contact" element={<Contact />} />

                <Route
                  path="/opportunities/internship"
                  element={<InternshipPage />}
                />

                <Route
                  path="/opportunities/jobs"
                  element={<JobsPage />}
                />

                <Route
                  path="/careers"
                  element={
                    <Navigate
                      to="/opportunities/jobs"
                      replace
                    />
                  }
                />

                <Route
                  path="/internship"
                  element={
                    <Navigate
                      to="/opportunities/internship"
                      replace
                    />
                  }
                />

                <Route path="/museum" element={<DigitalMuseum />} />

                <Route path="*" element={<NotFound />} />
              </Routes>
            </SiteLayout>
          }
        />
      </Routes>
    </>
  )
}
