import {useEffect,useMemo,useState} from 'react';
import {Link} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';
import {api} from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import AppointmentCard from '../components/AppointmentCard';

export default function DashboardPage(){
  const {user,token,logout}=useAuth();
  const [appointments,setAppointments]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState('');
  useEffect(()=>{api('/appointments/my',{token}).then(r=>setAppointments(r.data)).catch(e=>{if(e.status===401)logout();else setError('Unable to load your dashboard right now.')}).finally(()=>setLoading(false))},[token]);
  const upcoming=useMemo(()=>appointments.filter(a=>a.status==='booked'||a.status==='checked-in'||a.status==='in-consultation').sort((a,b)=>new Date(a.date)-new Date(b.date)),[appointments]);
  const next=upcoming[0];
  const counts={upcoming:upcoming.length,completed:appointments.filter(a=>a.status==='completed').length,cancelled:appointments.filter(a=>a.status==='cancelled').length};
  if(loading)return <LoadingSpinner/>;
  return <main className="page"><div className="page-head"><div><p className="eyebrow">YOUR CARE OVERVIEW</p><h1>Good morning, {user?.name?.split(' ')[0]||'there'}</h1><p>Everything you need for your next visit, in one calm place.</p></div></div>{error&&<p className="message">{error}</p>}<div className="stat-grid"><div className="stat-card"><span>Upcoming visits</span><strong>{counts.upcoming}</strong></div><div className="stat-card"><span>Completed visits</span><strong>{counts.completed}</strong></div><div className="stat-card"><span>Cancelled visits</span><strong>{counts.cancelled}</strong></div><div className="stat-card"><span>Total visits</span><strong>{appointments.length}</strong></div></div>{next?<section className="highlight"><div><p className="eyebrow">NEXT APPOINTMENT</p><h2>{next.doctorId?.name||'Your doctor'}</h2><p>{next.doctorId?.specialization||'Consultation'} · {new Date(next.date).toLocaleDateString('en-IN')} · {next.timeSlot} · {next.visitType}</p></div><Link className="primary-btn" to="/my-appointments">View details</Link></section>:<section className="panel empty"><h2>No upcoming appointments</h2><p>When you book a visit, your next appointment will appear here.</p><Link className="primary-btn" to="/book">Book an appointment</Link></section>}<div className="quick-actions"><Link to="/book">+ Book appointment</Link><Link to="/my-appointments">View all appointments</Link></div><section><div className="page-head"><div><p className="eyebrow">RECENT ACTIVITY</p><h2>Recent appointments</h2></div></div>{appointments.slice(0,3).map(a=><AppointmentCard key={a._id} appointmentNo={a.appointmentNo} doctorName={a.doctorId?.name||'Doctor'} date={a.date} timeSlot={a.timeSlot} visitType={a.visitType} status={a.status} fee={a.fee} onCancel={()=>{}}/>)}{!appointments.length&&<div className="panel empty"><p>Your appointment history is empty.</p></div>}</section></main>
}
