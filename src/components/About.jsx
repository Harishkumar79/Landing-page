import icon1 from "../assets/icon1.png";
import icon2 from "../assets/icon2.png";
import icon3 from "../assets/icon3.png";
import icon4 from "../assets/icon4.png";
import icon5 from "../assets/icon5.png";



export default function About() {
    return (
        <div className="about-container">
            <div className="about-boxs" style={{flex: 1,  justifyContent:"center"}}>
                <div className="about-first">
                    <div className="line1"></div>
                    <span className="about-span">About Us</span>
                    <div className="about-first-content1">Lillypad is the only Real Estate Investment tool you need for your business</div>
                </div>

                <div className="about-first">
                    <div className="about-icon-container">
                        <div className="cirular-icon"><img src={icon1} /></div>
                        <span>Become a Data-Driven Investor</span>
                    </div>
                    <div className="about-first-content2">Lilypads is the cloud-based real estate investment platform that helps you make data-driven investment decisions and assists with reaching your long term investment objectives.</div>
                </div>
                <div className="about-first">
                    <div className="about-icon-container">
                        <div className="cirular-icon"><img src={icon2} /></div>
                        <span>Lilypads can help you make smarter</span>
                    </div>
                    <div className="about-first-content3">Streamline your investment evaluation process and collaborate in reaching your long term investment objectives</div>

                </div>
                <div className="about-first">
                    <div className="about-icon-container">
                        <div className="cirular-icon"><img src={icon3} /></div>
                        <span>Manager Due Diligence</span>
                    </div>
                    <div className="about-first-content4">Evaluate managers against your objectives using traditional risk metrics with the addition of factor analysis. All it takes is a set of returns</div>

                </div>
                <div className="about-first">
                    <div className="about-icon-container">
                        <div className="cirular-icon"><img src={icon4} /></div>
                        <span>Optimize Asset Allocation</span>
                    </div>
                    <div className="about-first-content5">Understand the underlying risk drivers in your portfolio using the Lilypads analysis factors  and then optimize that portfolio based on objectives</div>

                </div>
                <div className="about-first">
                    <div className="about-icon-container">
                        <div className="cirular-icon"><img src={icon5} /></div>
                        <span>Our Subscribers</span>
                    </div>
                    <div className="about-first-content6">Serving a constellation of global subscribers Pension funds, Funds of Funds, Banks, Family offices, Asset managers, Wealth Managers</div>
                </div>
            </div>
        </div>
    )
}