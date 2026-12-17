import { useEffect, useMemo, useState } from 'react';
import { api } from './services/api.js';
import {
  Activity, ArrowRight, ArrowUpRight, BadgeCheck, Check, CheckCircle2,
  ChevronDown, ClipboardList, Clock3, HeartHandshake, Home, Leaf,
  Menu, Package, PackageCheck, Plus, Search, ShieldCheck, Stethoscope,
  X, XCircle, RotateCcw, AlertCircle
} from 'lucide-react';

const initialMedicines = [
  { id: 'MED-101', name: 'Atorvastatin', strength: '20 mg', category: 'Cardiovascular', form: 'Tablet', quantity: 45, unit: 'strips', expiry: '2027-11', status: 'Approved' },
  { id: 'MED-102', name: 'Metformin', strength: '500 mg', category: 'Diabetes care', form: 'Tablet', quantity: 32, unit: 'strips', expiry: '2027-08', status: 'Approved' },
  { id: 'MED-103', name: 'Cetirizine', strength: '10 mg', category: 'Allergy care', form: 'Tablet', quantity: 18, unit: 'strips', expiry: '2027-06', status: 'Approved' },
  { id: 'MED-104', name: 'Salbutamol inhaler', strength: '100 mcg', category: 'Respiratory', form: 'Inhaler', quantity: 8, unit: 'units', expiry: '2027-05', status: 'Approved' }
];

const navItems = [
  { id: 'home', label: 'Overview', icon: Home },
  { id: 'donate', label: 'Donate medicine', icon: HeartHandshake },
  { id: 'inventory', label: 'Medicine inventory', icon: Package },
  { id: 'pharmacist', label: 'Review donations', icon: ShieldCheck },
  { id: 'requests', label: 'Medicine requests', icon: ClipboardList }
];

function Brand() {
  return <div className="brand"><div className="brand-mark"><ShieldCheck size={21}/></div><div><strong>MedShare</strong><span>Medicine sharing prototype</span></div></div>;
}

function Header({ page, setPage, menuOpen, setMenuOpen }) {
  return <header className="topbar"><div className="topbar-inner"><button className="brand-button" onClick={() => setPage('home')}><Brand/></button><nav className={menuOpen ? 'nav-links open' : 'nav-links'}>{navItems.map(item => <button key={item.id} className={page === item.id ? 'nav-link active' : 'nav-link'} onClick={() => {setPage(item.id);setMenuOpen(false);}}>{item.label}</button>)}</nav><div className="header-right"><span className="prototype-pill"><span/> Prototype</span><button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button></div></div></header>;
}

function PageHeading({ eyebrow, title, description, action }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action}</div>;
}

function Stat({ icon: Icon, label, value, tone = 'mint' }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19}/></div><div><span>{label}</span><strong>{value}</strong></div></div>;
}

function Status({ value }) {
  const cls = value.toLowerCase().replaceAll(' ', '-');
  return <span className={`status status-${cls}`}><i/>{value}</span>;
}

function HomePage({ setPage, medicines, donations, requests }) {
  const approved = medicines.length;
  const pending = donations.filter(d => d.status === 'Pending review').length;
  return <>
    <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"/> COMMUNITY-LED MEDICINE SHARING</div><h1>Good medicine<br/><em>shouldn't go to waste.</em></h1><p className="hero-description">MedShare is a simple prototype exploring how eligible unused medicines could be donated, reviewed and made available to people who need them.</p><div className="hero-actions"><button className="btn btn-primary" onClick={() => setPage('donate')}>Donate medicine <ArrowRight size={17}/></button><button className="btn btn-secondary" onClick={() => setPage('inventory')}>Explore inventory</button></div><div className="hero-note"><ShieldCheck size={15}/> Demonstration only · No real medicine transactions</div></div><div className="hero-art animated-medicine-scene" aria-label="Floating medicine bottles, capsules and tablets animation">
      <div className="scene-glow"/><div className="scene-ring ring-a"/><div className="scene-ring ring-b"/>
      <div className="medicine-platform"><span className="platform-cross">✚</span></div>
      <div className="hero-bottle bottle-main"><div className="bottle-cap"/><div className="bottle-neck"/><div className="bottle-body"><span className="bottle-label-mark">✚</span><b>MED</b><small>CARE</small></div></div>
      <div className="hero-bottle bottle-small"><div className="bottle-cap"/><div className="bottle-neck"/><div className="bottle-body"><span className="bottle-label-mark">✚</span><b>HEALTH</b></div></div>
      <div className="blister-pack"><i/><i/><i/><i/><i/><i/></div>
      <div className="capsule capsule-one"><span/><span/></div><div className="capsule capsule-two"><span/><span/></div>
      <div className="tablet tablet-one"><b>+</b></div><div className="tablet tablet-two"><b>+</b></div><div className="tablet tablet-three"/>
      <div className="scene-bubble bubble-heart">♡</div><div className="scene-bubble bubble-recycle">↻</div><div className="scene-bubble bubble-care">✚</div>
      <div className="scene-caption"><span className="caption-icon">✚</span><div><strong>Care in every contribution</strong><small>Share resources. Support community health.</small></div></div>
    </div></section>
    <section className="stats-grid"><Stat icon={PackageCheck} label="Approved demo listings" value={approved} /><Stat icon={Clock3} label="Awaiting review" value={pending} tone="amber"/><Stat icon={ClipboardList} label="Requests submitted" value={requests.length} tone="blue"/><Stat icon={Activity} label="Prototype status" value="Active" tone="violet"/></section>
    <section className="section-block"><div className="section-title-row"><div><div className="eyebrow">HOW IT WORKS</div><h2>A simple journey, step by step.</h2><p>Three clear stages demonstrate the idea behind MedShare.</p></div><button className="text-button" onClick={() => setPage('donate')}>Start a donation <ArrowUpRight size={16}/></button></div><div className="steps-grid"><article className="step-card"><div className="step-number">01</div><div className="step-icon"><HeartHandshake/></div><h3>Donate</h3><p>A donor submits medicine details and basic packaging and expiry information.</p></article><article className="step-card"><div className="step-number">02</div><div className="step-icon"><Stethoscope/></div><h3>Review</h3><p>A pharmacist role reviews the submission in this simulated demonstration workflow.</p></article><article className="step-card"><div className="step-number">03</div><div className="step-icon"><PackageCheck/></div><h3>Request</h3><p>Approved demo listings appear in inventory and can receive a sample request.</p></article></div></section>
    <section className="callout"><div className="callout-icon"><ShieldCheck/></div><div><strong>A prototype with a clear purpose</strong><p>All listings and approvals in this version are demonstration data. This platform does not verify medicine safety or authorize redistribution.</p></div><button className="btn btn-light" onClick={() => setPage('inventory')}>View demo inventory <ArrowRight size={16}/></button></section>
  </>;
}

function formatMedicineQuantity(item) {
  // All tablet/capsule inventory is stored in strips. Older seeded listings
  // only have the strip count, so derive the individual count using 10 per strip.
  const isStripPack = ['Tablet', 'Capsule'].includes(item.form)
    && (item.unit === 'strips' || item.tabletCount != null || item.packSize != null);

  if (isStripPack) {
    const strips = Number(item.quantity || 0);
    const packSize = Number(item.packSize) || 10;
    const individualCount = item.tabletCount != null
      ? Number(item.tabletCount)
      : strips * packSize;
    const stripText = Number.isInteger(strips)
      ? String(strips)
      : strips.toFixed(2).replace(/\.?0+$/, '');
    const individualUnit = item.form === 'Capsule' ? 'capsules' : 'tablets';
    return `${stripText} ${strips === 1 ? 'strip' : 'strips'} (${individualCount} ${individualUnit})`;
  }

  return `${item.quantity} ${item.unit || 'units'}`;
}

function DonatePage({ onSubmit }) {
  const [form, setForm] = useState({ donor: '', email: '', medicine: '', strength: '', category: 'General medicine', form: 'Tablet', quantity: '1', expiry: '', packaging: 'Sealed and unopened', notes: '' });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');
  const [submitting, setSubmitting] = useState(false);
  const update = (key, value) => setForm(old => ({ ...old, [key]: value }));
  async function submit(e) {
    e.preventDefault();
    setMessage('');
    setSubmitting(true);
    try {
      await onSubmit(form);
      setMessageType('success');
      setMessage('Your demo donation has been submitted for review.');
      setForm({ donor: '', email: '', medicine: '', strength: '', category: 'General medicine', form: 'Tablet', quantity: '1', expiry: '', packaging: 'Sealed and unopened', notes: '' });
    } catch (error) {
      setMessageType('error');
      setMessage(error.message || 'The donation could not be submitted.');
    } finally {
      setSubmitting(false);
    }
  }
  return <><PageHeading eyebrow="DONOR WORKSPACE" title="Donate medicine" description="Share basic details about a medicine you would like to contribute to the demonstration."/><div className="form-layout"><form className="panel form-panel" onSubmit={submit}><div className="form-section-title"><span>01</span><div><h3>Donor information</h3><p>Who is submitting this donation?</p></div></div><div className="field-grid"><label className="field"><span>Donor name *</span><input required value={form.donor} onChange={e=>update('donor',e.target.value)} placeholder="Enter your name"/></label><label className="field"><span>Email address *</span><input required type="email" value={form.email} onChange={e=>update('email',e.target.value)} placeholder="you@example.com"/></label></div><div className="form-divider"/><div className="form-section-title"><span>02</span><div><h3>Medicine details</h3><p>Provide the information shown on the packaging.</p></div></div><div className="field-grid"><label className="field"><span>Medicine name *</span><input required value={form.medicine} onChange={e=>update('medicine',e.target.value)} placeholder="e.g. Paracetamol"/></label><label className="field"><span>Strength / dosage *</span><input required value={form.strength} onChange={e=>update('strength',e.target.value)} placeholder="e.g. 500 mg"/></label><label className="field"><span>Category</span><select value={form.category} onChange={e=>update('category',e.target.value)}>{['General medicine','Cardiovascular','Diabetes care','Respiratory','Allergy care','Other'].map(x=><option key={x}>{x}</option>)}</select></label><label className="field"><span>Medicine form</span><select value={form.form} onChange={e=>update('form',e.target.value)}>{['Tablet','Capsule','Syrup','Inhaler','Cream','Other'].map(x=><option key={x}>{x}</option>)}</select></label><label className="field"><span>{['Tablet','Capsule'].includes(form.form) ? `Quantity (${form.form === 'Capsule' ? 'capsules' : 'tablets'}) *` : 'Quantity (units) *'}</span><input required type="number" min="1" step="1" value={form.quantity} onChange={e=>update('quantity',e.target.value)}/><small className="field-hint">{['Tablet','Capsule'].includes(form.form) ? `10 ${form.form === 'Capsule' ? 'capsules' : 'tablets'} = 1 strip. Inventory will show the equivalent strip count.` : 'Enter the number of individual units.'}</small></label><label className="field"><span>Expiry date *</span><input required type="month" value={form.expiry} onChange={e=>update('expiry',e.target.value)}/></label><label className="field field-full"><span>Packaging condition</span><select value={form.packaging} onChange={e=>update('packaging',e.target.value)}><option>Sealed and unopened</option><option>Original packaging</option><option>Packaging condition unknown</option></select></label><label className="field field-full"><span>Additional notes (optional)</span><textarea rows="3" value={form.notes} onChange={e=>update('notes',e.target.value)} placeholder="Add any details relevant to this demo submission"/></label></div><div className="form-footer"><span className="required-note">* Required fields</span><button className="btn btn-primary" type="submit" disabled={submitting}>{submitting ? "Submitting…" : "Submit donation"} {!submitting && <ArrowRight size={16}/>}</button></div>{message && <div className={`success-message ${messageType === 'error' ? 'message-error' : ''}`}>{messageType === 'error' ? <AlertCircle size={17}/> : <CheckCircle2 size={17}/>} {message}</div>}</form><aside className="side-note"><div className="side-note-icon"><ShieldCheck/></div><h3>What happens next?</h3><p>Your submission enters the demo review queue. The pharmacist view can approve or reject it for the prototype inventory.</p><ul><li><Check size={15}/> Submission appears in review queue</li><li><Check size={15}/> Review decision updates its status</li><li><Check size={15}/> Approved demo listings enter inventory</li></ul><div className="notice-box"><strong>Prototype notice</strong><p>This form does not assess medicine quality, storage history, legal eligibility or patient suitability. Do not submit real patient or sensitive personal information.</p></div></aside></div></>;
}

function InventoryPage({ medicines, setPage, onRequest }) {
  const [query, setQuery] = useState(''); const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(medicines.map(m=>m.category))];
  const filtered = useMemo(()=>medicines.filter(m=>(category==='All'||m.category===category)&&`${m.name} ${m.strength} ${m.category}`.toLowerCase().includes(query.toLowerCase())),[medicines,category,query]);
  return <><PageHeading eyebrow="DEMO CATALOGUE" title="Medicine inventory" description="Browse sample listings approved within this prototype. These are not verified medicines available for real distribution." action={<div className="count-chip"><Package size={16}/>{medicines.length} listings</div>}/><div className="inventory-tools"><div className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search medicine or category..."/></div><div className="filter-pills">{categories.map(c=><button key={c} className={category===c?'filter-pill selected':'filter-pill'} onClick={()=>setCategory(c)}>{c}</button>)}</div></div>{filtered.length ? <div className="medicine-grid">{filtered.map(m=><article className="medicine-card" key={m.id}><div className="medicine-card-top"><span className="medicine-id">{m.id}</span><Status value="Approved"/></div><div className="medicine-symbol"><Package size={22}/></div><h3>{m.name}</h3><p className="medicine-strength">{m.strength} · {m.form}</p><div className="medicine-meta"><div><span>Quantity</span><strong>{formatMedicineQuantity(m)}</strong></div><div><span>Expiry</span><strong>{m.expiry || 'Not provided'}</strong></div></div><div className="medicine-category">{m.category}</div><button className="btn btn-primary btn-full" onClick={()=>onRequest(m)}>Request this medicine <ArrowRight size={15}/></button></article>)}</div> : <div className="empty-state"><Package size={30}/><h3>No matching medicines</h3><p>Try a different search term or category.</p><button className="btn btn-secondary" onClick={()=>{setQuery('');setCategory('All');}}>Clear filters</button></div>}<div className="inline-notice"><ShieldCheck size={17}/><span>Demo inventory only. Availability and approval status are simulated and do not indicate real-world medicine eligibility.</span></div></>;
}

function PharmacistPage({ donations, onReview }) {
  const [filter,setFilter] = useState('All');
  const [busyId,setBusyId] = useState('');
  const pending = donations.filter(d=>d.status==='Pending review');
  const visible = donations.filter(d=>filter==='All'||d.status===filter);
  async function handleReview(id,status){
    setBusyId(id);
    try { await onReview(id,status); }
    finally { setBusyId(''); }
  }
  return <><PageHeading eyebrow="REVIEW WORKSPACE" title="Donation review" description="Review sample donation submissions and record a decision for the prototype." action={<div className="count-chip"><Clock3 size={16}/>{pending.length} awaiting review</div>}/><div className="review-banner"><div className="review-banner-icon"><Stethoscope/></div><div><strong>Pharmacist demonstration view</strong><p>Actions here simulate a review decision. They do not certify medicine safety or replace a licensed professional's assessment.</p></div></div><div className="list-toolbar"><div><h2>Donation submissions</h2><p>{donations.length} total submissions in this session</p></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>Pending review</option><option>Approved</option><option>Rejected</option></select></div><div className="review-list">{visible.map(d=><article className="review-card" key={d.id}><div className="review-card-main"><div className="review-medicine-icon"><Package/></div><div className="review-details"><div className="review-title-row"><h3>{d.medicine} <span>{d.strength}</span></h3><Status value={d.status}/></div><p>Submitted by {d.donor} · {d.category}</p><div className="review-facts"><span><Package size={14}/>{formatMedicineQuantity(d)}</span><span><Clock3 size={14}/>Expires {d.expiry || 'Not specified'}</span><span>{d.form}</span></div></div></div>{d.status==='Pending review' && <div className="review-actions"><button className="btn btn-reject" disabled={busyId===d.id} onClick={()=>handleReview(d.id,'Rejected')}><XCircle size={16}/> Reject</button><button className="btn btn-approve" disabled={busyId===d.id} onClick={()=>handleReview(d.id,'Approved')}><CheckCircle2 size={16}/> {busyId===d.id ? 'Saving…' : 'Approve for demo'}</button></div>}</article>)}{visible.length===0&&<div className="empty-state"><ClipboardList size={30}/><h3>No submissions in this view</h3><p>Try another status filter or submit a demo donation.</p></div>}</div></>;
}

function RequestsPage({ medicines, requests, onSubmit, selectedMedicineId }) {
  const [form,setForm]=useState({recipient:'',contact:'',medicineId:selectedMedicineId || '',quantity:'1',reason:''}); const [message,setMessage]=useState(''); const [messageType,setMessageType]=useState('success'); const [submitting,setSubmitting]=useState(false);
  async function submit(e){e.preventDefault();const selected=medicines.find(m=>m.id===form.medicineId);if(!selected){setMessage('Please select an approved demo listing.');return;}setMessage('');setSubmitting(true);try{await onSubmit({...form,medicine:selected.name});setMessageType('success');setMessage('Your demo request has been recorded.');setForm({recipient:'',contact:'',medicineId:selectedMedicineId || '',quantity:'1',reason:''});}catch(error){setMessageType('error');setMessage(error.message||'The request could not be submitted.');}finally{setSubmitting(false);}}
  return <><PageHeading eyebrow="RECIPIENT WORKSPACE" title="Medicine requests" description="Submit a sample request against an approved listing and follow its demonstration status."/><div className="request-layout"><form className="panel request-form" onSubmit={submit}><div className="form-section-title"><span>01</span><div><h3>Request details</h3><p>Enter basic demonstration information.</p></div></div><label className="field"><span>Recipient name *</span><input required value={form.recipient} onChange={e=>setForm({...form,recipient:e.target.value})} placeholder="Enter recipient name"/></label><label className="field"><span>Contact email *</span><input required type="email" value={form.contact} onChange={e=>setForm({...form,contact:e.target.value})} placeholder="you@example.com"/></label><label className="field"><span>Select medicine *</span><select required value={form.medicineId} onChange={e=>setForm({...form,medicineId:e.target.value})}><option value="">Choose a demo listing</option>{medicines.map(m=><option value={m.id} key={m.id}>{m.name} · {m.strength}</option>)}</select></label><label className="field"><span>Requested quantity ({medicines.find(m=>m.id===form.medicineId)?.unit || 'units'}) *</span><input required type="number" min="1" step="1" value={form.quantity} onChange={e=>setForm({...form,quantity:e.target.value})}/><small className="field-hint">For tablet/capsule listings, request quantity is measured in strips, not individual tablets.</small></label><label className="field"><span>Note (optional)</span><textarea rows="3" value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})} placeholder="Optional note for this prototype"/></label><button className="btn btn-primary btn-full" type="submit" disabled={submitting}>{submitting ? "Submitting…" : "Submit demo request"} {!submitting && <ArrowRight size={16}/>}</button>{message&&<div className={`success-message ${messageType === "error" ? "message-error" : ""}`}>{messageType === "error" ? <AlertCircle size={17}/> : <CheckCircle2 size={17}/>} {message}</div>}</form><div className="request-history"><div className="list-toolbar"><div><h2>Recent requests</h2><p>Requests recorded in this demo session</p></div><span className="count-chip">{requests.length} total</span></div>{requests.length?requests.slice().reverse().map(r=><article className="request-item" key={r.id}><div className="request-item-icon"><ClipboardList/></div><div className="request-item-info"><strong>{r.medicine}</strong><span>{r.recipient} · Qty {r.quantity} {r.unit || 'units'}</span><small>{r.id}</small></div><Status value={r.status}/></article>):<div className="empty-state compact"><ClipboardList size={28}/><h3>No requests yet</h3><p>Submitted requests will appear here.</p></div>}<div className="notice-box"><strong>Important</strong><p>This is a user-flow demonstration only. It does not collect prescriptions, assess medical need or arrange medicine delivery.</p></div></div></div></>;
}

export default function App() {
  const [page,setPage]=useState('home');
  const [menuOpen,setMenuOpen]=useState(false);
  const [medicines,setMedicines]=useState([]);
  const [donations,setDonations]=useState([]);
  const [requests,setRequests]=useState([]);
  const [toast,setToast]=useState(null);
  const [loading,setLoading]=useState(true);
  const [loadError,setLoadError]=useState('');
  const [selectedMedicineId,setSelectedMedicineId]=useState('');
  const [resetting,setResetting]=useState(false);

  function notify(text,type='success'){setToast({text,type});window.setTimeout(()=>setToast(null),3500);}

  async function refreshState(){
    const state=await api.getState();
    setMedicines(state.medicines || []);
    setDonations(state.donations || []);
    setRequests(state.requests || []);
    return state;
  }

  useEffect(()=>{
    let active=true;
    api.getState()
      .then(state=>{if(active){setMedicines(state.medicines || []);setDonations(state.donations || []);setRequests(state.requests || []);setLoadError('');}})
      .catch(error=>{if(active)setLoadError(error.message);})
      .finally(()=>{if(active)setLoading(false);});
    return ()=>{active=false;};
  },[]);

  async function addDonation(data){
    await api.createDonation(data);
    await refreshState();
    notify('Donation added to the Python review queue.');
    setPage('pharmacist');
  }

  async function reviewDonation(id,status){
    try{
      await api.reviewDonation(id,status);
      await refreshState();
      notify(status==='Approved'?'Approved demo listing added to inventory.':'Donation marked as rejected.');
    }catch(error){notify(error.message || 'The review decision could not be saved.','error');}
  }

  async function addRequest(data){
    await api.createRequest(data);
    await refreshState();
    notify('Demo request saved by the Python API.');
  }

  function requestMedicine(medicine){setSelectedMedicineId(medicine.id);setPage('requests');notify(`${medicine.name} selected. Complete the request form.`);}

  async function resetDemoData(){
    if(!window.confirm('Reset all demo donations, approvals, inventory additions and requests to the original sample data?')) return;
    setResetting(true);
    try{
      await api.resetDemo();
      await refreshState();
      setSelectedMedicineId('');
      setPage('home');
      notify('Demo data restored to the original sample state.');
    }catch(error){notify(error.message || 'Could not reset demo data.','error');}
    finally{setResetting(false);}
  }

  if(loading) return <div className="app-shell"><div className="main-container"><div className="panel" style={{padding:28}}>Connecting to the MedShare Python API…</div></div></div>;

  if(loadError) return <div className="app-shell"><div className="main-container"><div className="panel" style={{padding:28}}><h2>Python backend unavailable</h2><p>{loadError}</p><p>Start the FastAPI server, then refresh this page.</p><button className="btn btn-primary" onClick={()=>window.location.reload()}>Retry connection</button></div></div></div>;

  const pageContent={
    home:<HomePage setPage={setPage} medicines={medicines} donations={donations} requests={requests}/> ,
    donate:<DonatePage onSubmit={addDonation}/> ,
    inventory:<InventoryPage medicines={medicines} setPage={setPage} onRequest={requestMedicine}/> ,
    pharmacist:<PharmacistPage donations={donations} onReview={reviewDonation}/> ,
    requests:<RequestsPage medicines={medicines} requests={requests} onSubmit={addRequest} selectedMedicineId={selectedMedicineId}/> 
  };

  return <div className="app-shell"><Header page={page} setPage={setPage} menuOpen={menuOpen} setMenuOpen={setMenuOpen}/><main className="main-container">{pageContent[page]}</main><footer className="footer"><div className="footer-inner"><Brand/><p>A student prototype exploring a more thoughtful way to share medicine resources.</p><div className="footer-bottom"><span>© 2026 MedShare Prototype</span><span>For demonstration and educational use only</span><div className="footer-actions"><button className="footer-reset" onClick={resetDemoData} disabled={resetting}><RotateCcw size={13}/>{resetting ? "Resetting…" : "Reset demo data"}</button><button onClick={()=>setPage('home')}>Back to overview <ArrowUpRight size={14}/></button></div></div></div></footer>{toast&&<div className={`toast ${toast.type === 'error' ? 'toast-error' : ''}`} role={toast.type === 'error' ? 'alert' : 'status'}>{toast.type === 'error' ? <AlertCircle size={18}/> : <CheckCircle2 size={18}/>} {toast.text}</div>}</div>;
}
