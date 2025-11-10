import './Header-1.css'
import HydraLogo from "../assets/Hydra-logo.svg"
import H from "../assets/H.svg"
import Y from "../assets/Y.svg"
import D from "../assets/D.svg"
import R from "../assets/R.svg"
import A from "../assets/A.svg"

function Header() {
    return (
        <header className="header">
            <nav className="nav">
                <div className="logo">
                    <img className='logo-img' src={HydraLogo} alt="" />
                    <div className='logo-text'>
                        <img className='text-i1' src={H} alt="" />
                        <img className='text-i2' src={Y} alt="" />
                        <img className='text-i3' src={D} alt="" />
                        <img className='text-i4' src={R} alt="" />
                        <img className='text-i5' src={A} alt="" />
                    </div>
                </div>
                <ul className="nav-menu">
                    <li><a href="#about">ABOUT</a></li>
                    <li><a href="#services">SERVICES</a></li>
                    <li><a href="#technologies">TECHNOLOGIES</a></li>
                    <li><a href="#how_to">HOW TO</a></li>
                </ul>
                <div className="buttons">
                    <button className='contact_us'>CONTACT US</button>
                    <button className='join_hydra'>JOIN HYDRA</button>
                </div>
            </nav>
        </header>
    )
}

export default Header