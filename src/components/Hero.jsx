import Img1 from "../assets/Group 48096406.png";
import Img2 from "../assets/Group 20793.png";

export default function Hero() {
    return (
        <div className="hero-container">
            <div className="hero-content">
                <div>
                    <div className="line1"></div>
                    <span className="hero-wel">Welcome to the</span>
                </div>
                <h1>Unprecedented Era of <span className="hero-heading">Real Estate Investing</span></h1>
                <p className="text-info">Lilypads uses sophisticated technologies for data-driven decisions in investing, managing and funding commercial real estate assets</p>
                <div className="start-btn"><a href="/">Start Investing Now -</a></div>
                <div className="counter-containeer">
                    <div>
                        <h3>658+</h3>
                        <p>Properties Registered</p>
                    </div>
                    <div>
                        <h3>685+</h3>
                        <p>Deals Cracked</p>
                    </div>
                    <div>
                        <h3>255+</h3>
                        <p>Investors</p>
                    </div>
                </div>
            </div>
            <div className="hidden"><img src={Img1}/></div>
            <div className="hidden"><img src={Img2}/></div>
        </div>
    )
}