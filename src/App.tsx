import { Route, Routes } from "react-router"
import Home from "./Pages/Home"
import Animations from "./Pages/Animations"
import Layout from "./Pages/Layout"
import Svg from "./Pages/Svg"
import Rectangle from "./Pages/Rectangle"

function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="animations" element={<Animations />} />
      <Route path="svg" element={<Svg />} />
      <Route path="rectangle" element={<Rectangle />} />
      <Route path="layout" element={<Layout />} />

    </Routes>
  )
}

export default App
