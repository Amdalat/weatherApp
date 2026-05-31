import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub } from '@fortawesome/free-brands-svg-icons'


function Header() {
    return (
        <nav>
            <h2 className='logo'>THE WEATHER <br/> <span>FORECASTING</span></h2>
            <h3 style={{ color: "grey" }}>2026-05-13 23:04 GMT</h3>
            <button className='gitbtn'><FontAwesomeIcon icon={faGithub} /></button>
        </nav>
    )
}

export default Header