import applogo from "../assets/logo.png"

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-left">
               
                <div className="subscribe-wrapper">
                    <input
                        type="email"
                        placeholder="Enter Your Email Here"
                        className="subscribe-input"
                    />
                    <button className="subscribe-btn">
                        Subscribe To Newsletter
                    </button>
                </div>

                <h2 className="cta-text">
                    Signup and start enjoying the benefits today!
                </h2>

                <button className="cta-btn">Sign Up To Lilypads</button>

                <div className="social-icons">
                    <div className="icon">f</div>
                    <div className="icon">t</div>
                    <div className="icon">in</div>
                    <div className="icon">▶</div>
                    <div className="icon">M</div>
                    <div className="icon">p</div>
                </div>
            </div>

            <div className="footer-divider"></div>

            <div className="footer-right">
                <div className="footer-col footer-col1">
                    <div className="logo"><img src={applogo} /></div>
                </div>
                <div className="footer-col wide">
                    <h4>Reach Us At</h4>
                    <p>
                        6751 Columbia Gateway Dr.,<br />
                        3rd floor, Columbia,<br />
                        MD 21046
                    </p>
                </div>

                <div className="footer-col">
                    <h4>Network</h4>
                    <p>Community</p>
                    <p>Investor</p>
                    <p>Broker</p>
                </div>

                <div className="footer-col">
                    <h4>Product</h4>
                    <p>Invest</p>
                    <p>Discover</p>
                    <p>Transact</p>
                    <p>Manage</p>
                </div>

                <div className="footer-col">
                    <h4>Our Story</h4>
                    <p>Approach</p>
                    <p>About Us</p>
                </div>

                <div className="footer-col">
                    <h4>Technology</h4>
                    <p>Artificial Intelligence</p>
                    <p>Block Chain</p>
                </div>

                <div className="footer-col">
                    <h4>Highlights</h4>
                    <p>
                        Impact of COVID-19 on the food and beverage industry and the retail
                        sector
                    </p>
                    <p>
                        Commercial lending during COVID-19: navigating the impact
                    </p>
                </div>

                <div className="footer-col">
                    <h4>Knowledge Center</h4>
                    <p>Resource</p>
                    <p>Blog</p>
                </div>
            </div>
        </footer>
    )
}