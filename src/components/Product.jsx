import '../assets/style/Product.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';
import React, { useState, useEffect } from 'react';

function Product () {

    const [time, setTime] = useState(new Date().toLocaleTimeString());
    const currentDate = new Date().toLocaleDateString();

    return (

<>

<section className='dashboard-sec py-5'>
   <div className='container-fluid'>

       <div className='row mb-4' data-aos="fade-up">
       <div className='col-12'>
          <div className='welcome-banner'>
            <span className='badge mb-2'>Workspace Profile</span>
            <h2 className='welcome-title mb-1'>Welcome Back, Ajith</h2>
                <p className='welcome-subtitle'>
                <i className="bi bi-calendar3"></i>{currentDate} | System Location: <span className='loc-span'>Chennai Hub</span>
                </p>
            </div>
       </div>
       </div>

       <div className='row g-4 mb-4' data-aos="fade-up" data-aos-delay="100">
         <div className='col-12 col-md-4'>
            <div className='dash-card card h-100'>
               <h6 className='card-head'>Shift Tracking Logs</h6>
               <div className='clock-display'>
                {time}
               </div>
               <p className='dash-para mb-3'>
                Shift Window: 09:00 AM - 06:00 PM
               </p>
               
            </div>
         </div>

      <div className='col-12 col-md-4'>
         <div className='dash-card card h-100'>
            <h6 className='card-head'>Available Leave Quotes</h6>
            <div className='row text-center'>
               <div className='col-4'>
                   <div className='leave-counter-pill'>
                       <h4 className='dash-title'>08</h4>
                       <span className='dash-span'>Casual</span>
                   </div>
               </div>

                <div className='col-4'>
                   <div className='leave-counter-pill'>
                       <h4 className='dash-title'>05</h4>
                       <span className='dash-span'>Medical</span>
                   </div>
               </div>

               <div className='col-4'>
                   <div className='leave-counter-pill'>
                       <h4 className='dash-title'>12</h4>
                       <span className='dash-span'>Earned</span>
                   </div>
               </div>
               
            </div>

       <p className='counter-para text-center'>
        Next structural auto-credit reload cycle inside 10 days
       </p>

         </div>
      </div>

      <div className='col-12 col-md-4'>
          <div className='dash-card card h-100'>
             <h6 className='card-head'>Recent Payroll Release</h6>
             <div className='payroll-snapshot'>
                <span className='pay-span'>May 2026 Pay Cycle</span>
                <h3 className='payroll-head'>₹45,500.00</h3>
                <span className='bg-badge'><i className="bi bi-check-circle-fill me-1"></i>Disbursed Securely</span>
             </div>
             <button className='btn-dash-action w-100'>
                <i className="bi bi-file-earmark-pdf"></i>
                Get Latest Payslip
             </button>
          </div>
      </div>

       </div>

   </div>
</section>

</>

    )
}
export default Product;