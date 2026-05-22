import '../assets/style/Home.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';
import hero from '../assets/images/hero.jpg';

function Home () {
    return (

<>

{/* {hero-section} */}

<section className='hero-sec py-5'>
    <div className='container-fluid'>
        
    <div className='row mb-5 text-center' data-aos="fade-up">
       <div className='col-12'>
           <div className='hero-showcase-box'>
               <span className='hero-badge'>Central Command Gateway</span>
               <h1 className='hero-title'>Talent OS Workforce Architecture</h1>
               <p className='hero-sub-title'>
                Secure enterprise environment management framework. Seamlessly track operations logs, payroll logs, and shift compliance data metrics.
               </p>
               <div className='hero-action-trigger justify-content-center'>
                  <Link to="/" className='btn-hero1'><i className="bi bi-speedometer2 me-2"></i>Workspace Hub</Link>
                  <Link to="/login" className='btn-hero2'><i className="bi bi-shield-lock-fill me-2"></i>Admin Vault</Link>
               </div>
           </div>
       </div>
    </div>

    </div>
</section>

{/* {feature-sec} */}

<section className='feature-sec py-5'>
   <div className='container'>
        <div className='row g-4 mb-5' data-aos="fade-up" data-aos-delay="150">

           <div className='col-12 col-md-6'>
               <div className='feature-summary-card'>
                   <h6 className='feature-title'><i className="bi bi-cpu-fill"></i>System Features Matrix</h6>
                   <ul className='feature-list-group'>
                      <li className='feat-sheet'><i className="bi bi-check2-circle"></i>Real-time Clock Precision Log Sheet Tickers</li>
                      <li className='feat-sheet'><i className="bi bi-check2-circle"></i>Automated Leave Balance Tracking Calculations</li>
                      <li className='feat-sheet'><i className="bi bi-check2-circle"></i>Encrypted Payslip Generation Documents Matrix</li>
                   </ul>
               </div>
           </div>

           <div className='col-12 col-md-6'>
               <div className='feature-summary-card'>
                   <h6 className='feature-title'><i className="bi bi-megaphone-fill"></i>Corporate Broadcast Sheet Logs</h6>
                   <div className='announcement-strip'>
                      <small className='anno-h'>System Alert</small>
                      <span className='annon-s'>Payroll auto-disbursement runs cycle sequence active inside 10 days.</span>
                   </div>
                    <div className='announcement-strip'>
                       <small className='anno-h'>Compliance Notice</small>
                       <span className='annon-s'>Biometric logs updates trace check configuration changes execute on Sunday night window.</span>
                    </div>
               </div>
           </div>

        </div>
   </div>
</section>

{/* {image-sec} */}

<section className='img-sec' data-aos="zoom-in" data-aos-delay="200">
    <div className='container'>
        <div className='row'>
            <div className='col-12'>
                    <div className='card-img'>
                       <img src={hero} alt="hr" className='img-fluid image-gal' />
                    </div>
            </div>
        </div>
    </div>
</section>

{/* {leavehub-section} */}

<section className='leave-sec py-5' id='leave' data-aos="fade-up">
   <div className='container'>

      <div className='row'>
         
      <div className='col-12'>
          <h3 className='hub-main-title'>Leave Application Desk</h3>
          <p className='hub-sub-para'>Submit your time-off records directly to the HR portal securely.</p>
      </div>

      </div>

       <div className='row justify-content-center'>
             <div className='col-12 col-md-8 col-lg-6'>
                <div className='form-card'>
                    
                 <div className='mb-3'>
                    <label className='form-label input-label-text'>Leave Category</label>
                    <select className='form-select hub-input'>
                        <option value="">-- Choose Category Type --</option>
                        <option value="Casual">Casual Leave (CL)</option>
                        <option value="Medical">Medical Leave (ML)</option>
                        <option value="Earned">Earned Leave (EL)</option>
                    </select>
                 </div>

                 <div className='row'>
                    <div className='col-6 mb-3'>
                        <label className='form-label input-label-text'>Start Date</label>
                        <input type="date" className='form-control hub-input' />
                    </div>
                    <div className='col-6 mb-3'>
                         <label className='form-label input-label-text'>End Date</label>
                         <input type="date" className='form-control hub-input' />
                    </div>
                 </div>

                 <div className='mb-4'>
                    <label className='form-label input-label-text'>Reason for Leave</label>
                    <textarea className='form-control hub-input' rows="4" placeholder="Reason.?"></textarea>
                 </div>

                 <button className='btn btn-submit-hub'>
                    Request Leave
                 </button>

                </div>
             </div>
       </div>

   </div>
</section>

</>

    )
}
export default Home;