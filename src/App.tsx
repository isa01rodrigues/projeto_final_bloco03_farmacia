import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './Components/footer/Footer'
import Navbar from './Components/Navbar'
import Home from './pages/home/Home'

function App() {
  return(
   <BrowserRouter>
				<Navbar />
				<div className="min-h-[80vh]">
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/home"	element={<Home />}
						/>
					</Routes>
				</div>
				<Footer />
			</BrowserRouter>
  )
}

export default App
