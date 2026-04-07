import { Route, Routes } from "react-router"
import "./App.css"
import Home from "./pages/home/Home"
import Contact from "./pages/contact/Contact"
import Header from "./components/header/Header"
import Footer from "./components/footer/Footer"
import { useState } from "react"
import NotFound from "./pages/notFound/NotFound"

function App() {
  const [isConnected, setIsConnected] = useState(false)

  //App devient le layout de mon app
  // Il disposera de TOUS les composants affichés sur CHAQUE PAGE
  //Je redirige à l'interieur de mon main, les composants slon l'url choisie par l'utilisateur
  return (
    <>
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/contact"
            element={<Contact isConnected={isConnected} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
