import Info from "/components/Info.jsx";
import About from "/components/About.jsx";
import Interest from "/components/Interest.jsx";
import Footer from "/components/Footer.jsx";

export default function App() {
    return (
        <>
            <main className = "card">
                <div  className = "top">
                    <Info />
                </div>
                <div className= "centre">
                    <About />
                    <Interest />   
                </div>
                <div className= "bottom">
                    <Footer />   
                </div>
            </main>
        </> 
    )
}