import { AuthProvider } from './context/AuthContext'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Services from './components/Services/Services'
import Portfolio from './components/Portfolio/Portfolio'
import Stack from './components/Stack/Stack'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

export default function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />
          <Services />
          <Portfolio />
          <Stack />
          <Contact />
        </main>
        <Footer />
      </div>
    </AuthProvider>
  )
}
