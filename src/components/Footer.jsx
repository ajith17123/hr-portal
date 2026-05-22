import '../assets/style/Footer.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Footer () {

const currentYear = new Date().getFullYear();

    return (

<>

<footer className='foot-sec py-5'>
   <div className='container-fluid'>
     <div className='row g-4 mb-4'>
       
    <div className='col-12 col-lg-4'>
        <div className='footer-brand-card'>
            <h3 className='f-brand'>Talent OS</h3>
            <p className='f-para'>
                Next-generation internal enterprise asset management portal. 
                Synchronizing workforce dynamics, secure payroll models, 
                and real-time attendance logs tracking panels.
            </p>
        </div>
    </div>

    <div className='col-6 col-lg-2 col-md-4'>
        <h6 className='footer-head'>Modules</h6>
        <ul className='footer-menu-list'>
            <li><Link to="/" className='f-menu-link'>Workspace Hub</Link></li>
            <li><Link to="/" className='f-menu-link'>Attendance Logs</Link></li>
            <li><Link to="/" className='f-menu-link'>Leave Tracker</Link></li>
            <li><Link to="/" className='f-menu-link'>Payroll Matrix</Link></li>
        </ul>
    </div>

    <div className='col-lg-3 col-md-4 col-6'>
       <h6 className='footer-head'>Security & Legal</h6>
       <ul className='footer-menu-list'>
            <li><Link to="/" className='f-menu-link'>Privacy Shield</Link></li>
            <li><Link to="/" className='f-menu-link'>Terms Of Use</Link></li>
            <li><Link to="/" className='f-menu-link'>Data Governance</Link></li>
            <li><Link to="/" className='f-menu-link'>Access Audits</Link></li>
        </ul>
    </div>

    <div className='col-lg-3 col-md-4 col-12'>
        <h6 className='footer-head'>Internal Support</h6>
        <div className='support-box'>
        <p className='foot-support'><a href="mailto:hr-desk@talentos.com" className="foot-link-action">
            <i className="bi bi-envelope-fill"></i>hr-desk@talentos.com
        </a></p>
        <p className='foot-support'><a href="tel:4402" className="foot-link-action">
            <i className="bi bi-telephone-fill"></i>Ext: 4402 (IT Support)
        </a></p>
        </div>
    </div>

     </div>

     <div className='row align-items-center g-3'>
        <div className='col-12 text-center'>
           <p className='footer-copy-para'>
               &copy; {currentYear} <span className='copy-span'>Talent OS Architecture</span>.
           </p>
        </div>
     </div>

   </div>
</footer>

</>

    )
}
export default Footer;