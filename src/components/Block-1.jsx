import './Block-1.css'
import HydraLogo from "../assets/Hydra-logo.svg"
import H from "../assets/H.svg"
import Y from "../assets/Y.svg"
import D from "../assets/D.svg"
import R from "../assets/R.svg"
import A from "../assets/A.svg"
import ArrowRight from "../assets/arrow-right.svg"
import BannerImage from "../assets/banner-image.png"

function Header() {
    return (
        <div className='block-1'>
            <header className="header">
                <nav className="nav">
                    <div className="logo">
                        <img className='logo-img' src={HydraLogo} alt="Hydra Logo" />
                        <div className='logo-text'>
                            <img className='text-i1' src={H} alt="H" />
                            <img className='text-i2' src={Y} alt="Y" />
                            <img className='text-i3' src={D} alt="D" />
                            <img className='text-i4' src={R} alt="R" />
                            <img className='text-i5' src={A} alt="A" />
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
            <div className='banner'>
                <div className='b-content'>
                    <div className='c-text'>
                        <h1><span>Dive</span> Into The Depths</h1>
                        <h1>Of <span>Virtual Reality</span></h1>
                    </div>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, 
                        sed do eiusmod tempor incididunt ut labore et dolore 
                        nisl tincidunt eget. Lectus mauris eros in vitae.
                    </p>
                    <div className='c-button'>
                        <button>BUILD YOUR WORLD</button>
                        <img src={ArrowRight} alt="Arrow Right" />
                    </div>
                </div>
                <div className='banner-image'>
                    <img src={BannerImage} alt="Virtual Reality" />
                </div>
            </div>
        </div>
    )
}

export default Header