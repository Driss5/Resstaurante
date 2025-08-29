import NavBar from "../Component/NavBar";
import HeroSection from "../Component/HeroSection";
import SliderMenu from "../Component/SliderMenu";
import '../Css/home.css'
import About from "../Component/About";
import ViewMenu from "../Component/ViewMenu";
import Footer from "../Component/Footer";
function Home () {
    return (
        <>
            <NavBar />
            <div className='space-home-1'>
                <HeroSection />
                <SliderMenu />
            </div>
            <ViewMenu />
            <About />
            <Footer />
        </>
    )
}
export default Home;