import applogo from "../assets/logo.png"

export default function Navbar() {
    return (
        <nav className="nav-container">
            <div className="logo-container">
                <img src={applogo} alt="logo" className="logo-img" />
            </div>

            <div className="nav-tabs" >
                <a href="/">Home</a>
                <a href="/">Network</a>
                <a href="/">Product</a>
                <a href="/">Technology</a>
                <a href="/">Our Story</a>
                <a href="/">Knowledge Center</a>
            </div>

            <div className="nav-btn" >
                <a href="/" className="contact-btn">Contact Us</a>
                <a href="/" className="login-btn">Log in</a>
            </div>
        </nav>
    )
}