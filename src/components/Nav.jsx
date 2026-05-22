import '../assets/style/Nav.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Nav () {
    return (

<>

<section className='nav-sec'>
   <nav className="navbar navbar-expand-lg navbar-dark">
  <div className="container-fluid">
    <Link className="navbar-brand" to="/">Talent OS</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item">
          <Link className="nav-link" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/product">Dashboard</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/about">Attendance</Link>
        </li>
        <li className="nav-item">
          <NavHashLink className="nav-link" to="/#leave">Leave-Hub</NavHashLink>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/product">Payroll/Payslips</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/login">Admin</Link>
        </li>
      </ul>

      <div className='nav-btn'>
          <button className='btn-nav1'><Link className='but-nav-link1' to="/login">My Profile<i className="bi bi-person"></i></Link></button>   
          <button className='btn-nav2'><Link className='but-nav-link2' to="/">Sign Out<i className="bi bi-box-arrow-right"></i></Link></button> 
      </div>

    </div>
  </div>
</nav>
</section>

</>

    )
}
export default Nav;