import Navigation from "./share/Navigation"
import Home from "./views/Home"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const App = () => {
  return (
    <section>
      <Navigation />
      <Home />
    </section>
  )
}

export default App