import React,{ useState } from 'react' 
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Books from './pages/Books'
import Categories from './pages/Categories'
import About from './pages/About'
import Login from './componants/Login'
import './App.css'
import Navbar from './componants/Navbar'
import Landing_page from './componants/Landing_page'
import Footer from './componants/Footer'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <>



	    <div className="min-h-screen flex flex-col bg-[#FAF1E8] border-b font-sans antialiased text-slate-900">
	      {/* Navbar visible only after login */}
	      {isLoggedIn && (
	        <Navbar
	          isLoggedIn={isLoggedIn}
	          setIsLoggedIn={setIsLoggedIn}
	        />
	      )}
	      <main className="flex-grow">
	        <Routes>
	          {/* Login Route */}
	          <Route
	            path="/login"
	            element={
	              isLoggedIn ? (
	                <Navigate to="/" />
	              ) : (
	                <Login setIsLoggedIn={setIsLoggedIn} />
	              )
	            }
	          />
	          {/* Home route (Landing page component) */}
	          <Route
	            path="/"
	            element={isLoggedIn ? <Landing_page /> : <Navigate to="/login" />}
	          />
	          {/* Pages */}
	          <Route
	            path="/home"
	            element={isLoggedIn ? <Home /> : <Navigate to="/login" />}
	          />
	          <Route
	            path="/books"
	            element={isLoggedIn ? <Books /> : <Navigate to="/login" />}
	          />
	          <Route
	            path="/categories"
	            element={isLoggedIn ? <Categories /> : <Navigate to="/login" />}
	          />
	          <Route
	            path="/about"
	            element={isLoggedIn ? <About /> : <Navigate to="/login" />}
	          />
	          {/* Fallback */}
	          <Route
	            path="*"
	            element={<Navigate to={isLoggedIn ? "/" : "/login"} />}
	          />
	        </Routes>
	      </main>
	      {/* Footer visible only after login */}
	      {isLoggedIn && <Footer />}
	    </div>

    </>
  )
}

export default App
