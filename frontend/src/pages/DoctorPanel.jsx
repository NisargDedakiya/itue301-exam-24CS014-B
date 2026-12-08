import {useEffect,useMemo,useState} from 'react';
import {useAuth} from '../context/AuthContext';
import {api} from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const nextStatus={booked:'checked-in','checked-in':'in-consultation','in-consultation':'completed'};

export default function DoctorPanel(){
  const {token}=useAuth();
  const [profile,setProfile]=useState(null),[appointments,setAppointments]=useState([]),[filter,setFilter]=useState('All'),[query,setQuery]=useState(''),[loading,setLoading]=useState(true),[message,setMessage]=useState('');
  const load=async()=>{try{const [p,a]=await Promise.all([api('/doctors/me',{token}),api('/appointments/doctor',{token})]);setProfile(p.data);setAppointments(a.data)}catch(e){setMessage(e.message)}finally{setLoading(false)}};
  useEffect(()=>{load()},[]);
  const toggle=async()=>{try{const r=await api('/doctors/me',{token,method:'PATCH',body:{isAvailable:!profile.isAvailable}});setProfile(r.data);setMessage('Availability updated.')}catch(e){setMessage(e.message)}};
  const advance=async id=>{try{const r=await api(`/appointments/${id}/status`,{token,method:'PATCH'});setAppointments(xs=>xs.map(a=>a._id===id?r.data:a));setMessage('Appointment status updated.')}catch(e){setMessage(e.message)}};
  const visible=useMemo(()=>appointments.filter(a=>(filter==='All'||a.status===filter)&&(`${a.patientId?.name||''} ${a.appointmentNo}`.toLowerCase().includes(query.toLowerCase()))),[appointments,filter,query]);
  if(loading)return <LoadingSpinner/>;
  return <main className="page"><div className="page-head"><div><p className="eyebrow">DOCTOR PORTAL</p><h1>{profile?.name||'Doctor dashboard'}</h1><p>{profile?.specialization} · ₹{profile?.consultationFee} consultation</p></div><button onClick={toggle} className={profile?.isAvailable?'availability on':'availability'}>{profile?.isAvailable?'Available':'Unavailable'}</button></div>{message&&<p className="message success-msg">{message}</p>}<div className="dashboard-grid"><section className="panel"><h3>Profile overview</h3><p>Consultation fee: <strong>₹{profile?.consultationFee}</strong></p><p>Today's appointments: <strong>{appointments.filter(a=>new Date(a.date).toDateString()===new Date().toDateString()).length}</strong></p><button onClick={toggle}>Set {profile?.isAvailable?'unavailable':'available'}</button></section><section className="panel"><h3>Appointment queue</h3><div className="doctor-filters"><input placeholder="Search patient or appointment" value={query} onChange={e=>setQuery(e.target.value)}/><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>booked</option><option>checked-in</option><option>in-consultation</option><option>completed</option><option>cancelled</option></select></div></section></div><section className="doctor-list">{visible.length?visible.map(a=><article className="appointment-card" key={a._id}><div><small>{a.appointmentNo}</small><h3>{a.patientId?.name||'Patient'}</h3><p>{new Date(a.date).toLocaleDateString('en-IN')} · {a.timeSlot} · {a.visitType}</p></div><div className="card-right"><span className={`status ${a.status}`}>{a.status}</span>{nextStatus[a.status]&&<button onClick={()=>advance(a._id)}>Mark {nextStatus[a.status]}</button>}</div></article>):<div className="empty panel"><h3>No appointments found</h3><p>Try another filter or search term.</p></div>}</section></main>;
}
