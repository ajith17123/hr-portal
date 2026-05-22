import '../assets/style/About.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';

function About () {

const attendanceLogs = [
        { id: 1, date: "2026-05-22", shift: "General Shift", punchIn: "09:12 AM", punchOut: "06:02 PM", remark: "On Time" },
        { id: 2, date: "2026-05-21", shift: "General Shift", punchIn: "09:05 AM", punchOut: "06:00 PM", remark: "On Time" },
        { id: 3, date: "2026-05-20", shift: "General Shift", punchIn: "09:45 AM", punchOut: "06:15 PM", remark: "Late Arrival" },
        { id: 4, date: "2026-05-19", shift: "General Shift", punchIn: "---", punchOut: "---", remark: "Casual Leave" },
        { id: 5, date: "2026-05-18", shift: "General Shift", punchIn: "08:58 AM", punchOut: "06:05 PM", remark: "On Time" },
    ];

    return (

<>

<section className='attendance-sec py-5'>
   <div className='container-fluid'>
      
     <div className='row mb-4' data-aos="fade-up">
        <div className='col-12'>
           <h3 className='atten-title'>Attendance Log Ledger</h3>
           <p className='atten-para'>Verify, audit, and trace employee secure daily punch operations cycles.</p>
        </div>
     </div>

     <div className='row g-4' data-aos="fade-up" data-aos-delay="100">

        <div className='col-12 col-md-4'>
            <div className='stat-mini-box'>
                <span className='stat-para'>Present Ratio</span>
                <h2 className='stat-title'>92% <span className='stat-min-s'>(22/24 Days)</span></h2>
            </div>
        </div>

        <div className='col-12 col-md-4'>
            <div className='stat-mini-box'>
                <span className='stat-para'>Avg Hours Logged</span>
                <h2 className='stat-title'>8.4 Hrs / Day</h2>
            </div>
        </div>
        
        <div className='col-12 col-md-4'>
            <div className='stat-mini-box'>
                <span className='stat-para'>Late Influx Markers</span>
                <h2 className='stat-title'>01 Day<span className='stat-min-s'>This Month</span></h2>
            </div>
        </div>

     </div>

     <div className='row' data-aos="fade-up" data-aos-delay="200">
        <div className='col-12'>
           <div className='table-card-wrapper'>
              <h6 className='table-title'>Monthly Log Matrix Sheet</h6>
              <div className='table-responsive'>
                   <table className='table-custom'>
                      <thead>
                           <tr>
                              <th>Date</th>
                              <th>Shift</th>
                              <th>Punch In</th>
                              <th>Punch Out</th>
                              <th>Remarks</th>
                           </tr>
                      </thead>
                      <tbody>
                        {attendanceLogs.map((log) => (
                            <tr key={log.id}>
                                <td className='tab-att'>{log.date}</td>
                                <td className='tab-att'>{log.shift}</td>
                                <td className='tab-att'>{log.punchIn}</td>
                                <td className='tab-att'>{log.punchOut}</td>
                                <td className='tab-att'>{log.remark}</td>
                            </tr>
                        ))}
                      </tbody>
                   </table>
              </div>
           </div>
        </div>
     </div>

   </div>
</section>

</>

    )
}
export default About;