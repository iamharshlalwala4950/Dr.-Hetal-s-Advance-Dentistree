import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, X, ArrowUpRight, ArrowRight, Star, ShieldCheck, Sparkles, Clock3, MapPin, Phone, Instagram, Facebook, MessageCircle, Smile, CheckCircle2, Heart, ChevronDown } from 'lucide-react';
import './style.css';

const phone = '+918154930063';
const services = [
  {icon:'sparkle', title:'Smile Makeovers', text:'Personalised cosmetic treatments designed to help your smile look and feel its best.'},
  {icon:'tooth', title:'Dental Implants', text:'Modern tooth-replacement solutions planned around comfort, function and confidence.'},
  {icon:'shield', title:'Root Canal Treatment', text:'Gentle, careful treatment focused on relieving discomfort and preserving natural teeth.'},
  {icon:'smile', title:'Teeth Whitening', text:'Refresh your smile with professional whitening options and personalised guidance.'},
  {icon:'heart', title:'Preventive Dentistry', text:'Routine check-ups and cleanings to help keep your teeth and gums healthy.'},
  {icon:'tooth', title:'Braces & Aligners', text:'Explore treatment options to improve tooth alignment and your bite.'}
];
function ServiceIcon({type}) {
  const props={size:23,strokeWidth:1.7};
  if(type==='sparkle') return <Sparkles {...props}/>;
  if(type==='shield') return <ShieldCheck {...props}/>;
  if(type==='smile') return <Smile {...props}/>;
  if(type==='heart') return <Heart {...props}/>;
  return <span className="tooth-mark">✳</span>;
}
function App(){
  const [menuOpen,setMenuOpen]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  useEffect(()=>{
    const onScroll=()=>setScrolled(window.scrollY>24);
    window.addEventListener('scroll',onScroll,{passive:true});
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
    return ()=>{window.removeEventListener('scroll',onScroll);observer.disconnect()};
  },[]);
  const close=()=>setMenuOpen(false);
  const nav=[['Home','#home'],['About','#about'],['Treatments','#treatments'],['Why Us','#why-us'],['Visit Us','#visit']];
  return <div>
    <div className="topline"><span><MapPin size={13}/> Marvella Business Hub, Adajan, Surat</span><span className="top-hours"><Clock3 size={13}/> Mon–Sat · 9 AM–1 PM & 4 PM–8 PM</span></div>
    <header className={`navbar ${scrolled?'scrolled':''}`}>
      <a className="brand" href="#home" onClick={close}><span className="brand-icon"><Smile size={25}/></span><span><b>Dr. Hetal's</b><small>ADVANCE DENTISTREE</small></span></a>
      <nav className={menuOpen?'nav-links open':'nav-links'}>{nav.map(([n,h])=><a key={n} href={h} onClick={close}>{n}</a>)}<a className="nav-mobile-cta" href={`tel:${phone}`}>Call Clinic <ArrowUpRight size={15}/></a></nav>
      <a className="nav-cta" href={`tel:${phone}`}><Phone size={16}/> Book an Appointment <ArrowUpRight size={15}/></a>
      <button className="menu-btn" aria-label="Toggle menu" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-bg-orb orb-one"></div><div className="hero-bg-orb orb-two"></div>
        <div className="hero-inner">
          <div className="hero-copy reveal">
            <div className="eyebrow"><span className="eyebrow-dot"></span> ADVANCED DENTAL CARE IN ADAJAN</div>
            <h1>A healthier smile.<br/><em>A happier you.</em></h1>
            <p className="hero-lead">Thoughtful dental care in a comfortable space. Because every smile deserves expert attention and a personal touch.</p>
            <div className="hero-actions"><a className="btn btn-primary" href={`tel:${phone}`}>Book your visit <ArrowUpRight size={18}/></a><a className="text-link" href="#treatments">Explore treatments <ArrowRight size={17}/></a></div>
            <div className="hero-proof"><div className="avatar-stack"><span>H</span><span>☺</span><span>+</span></div><div><div className="stars">★★★★★ <b>4.9/5</b></div><small>Rated by 245 Google reviewers</small></div></div>
          </div>
          <div className="hero-visual reveal">
            <div className="hero-image-wrap"><img src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1100&q=85" alt="Modern dental clinic treatment room"/><div className="image-shade"></div></div>
            <div className="floating-note"><span className="note-icon"><ShieldCheck size={21}/></span><span><b>Care you can feel good about</b><small>Comfort-first approach</small></span></div>
            <div className="round-stamp"><span>YOUR SMILE<br/>MATTERS</span><Smile size={23}/></div>
          </div>
        </div>
        <div className="hero-bottom"><span>01 / 04</span><span className="bottom-line"></span><span>CARE THAT MAKES YOU SMILE</span></div>
      </section>

      <section className="trust-strip"><div className="trust-item"><Star/><div><b>4.9 / 5 Google rating</b><small>245 patient reviews</small></div></div><div className="trust-item"><ShieldCheck/><div><b>Patient-first approach</b><small>Care with attention</small></div></div><div className="trust-item"><Sparkles/><div><b>Modern dental care</b><small>Focused on your smile</small></div></div><div className="trust-item"><Clock3/><div><b>Convenient timings</b><small>Monday to Saturday</small></div></div></section>

      <section className="section about" id="about"><div className="about-photo reveal"><img src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1000&q=85" alt="Dentist preparing for a patient"/><div className="photo-caption"><span className="caption-icon"><Heart size={17}/></span><span><b>Your comfort comes first</b><small>A welcoming dental experience</small></span></div></div><div className="about-copy reveal"><div className="eyebrow">A LITTLE ABOUT US</div><h2>Dental care with<br/><em>a human touch.</em></h2><p>At Dr. Hetal's Advance Dentistree, we believe a confident smile begins with feeling heard, understood and cared for.</p><p>Our focus is to make your dental visits feel clear and comfortable, with treatment recommendations explained around your needs and goals.</p><div className="check-list"><span><CheckCircle2/> Personalised attention</span><span><CheckCircle2/> Clear treatment guidance</span><span><CheckCircle2/> Comfort-focused care</span></div><a className="text-link" href="#visit">Plan your visit <ArrowRight size={17}/></a></div></section>

      <section className="treatments section" id="treatments"><div className="section-heading reveal"><div><div className="eyebrow">WHAT WE CAN HELP WITH</div><h2>Care for every<br/><em>kind of smile.</em></h2></div><p>From routine dental care to smile-enhancing treatments, discover options to support your oral health.</p></div><div className="service-grid">{services.map((s,i)=><article className="service-card reveal" key={s.title}><div className="service-icon"><ServiceIcon type={s.icon}/></div><span className="service-num">0{i+1}</span><h3>{s.title}</h3><p>{s.text}</p><a href={`tel:${phone}`} aria-label={`Enquire about ${s.title}`}><ArrowUpRight size={19}/></a></article>)}</div><p className="disclaimer">Treatment suitability is determined after a clinical examination and consultation.</p></section>

      <section className="feature-band" id="why-us"><div className="feature-inner"><div className="feature-copy reveal"><div className="eyebrow light">THE DENTISTREE DIFFERENCE</div><h2>Small details.<br/><em>Big reasons to smile.</em></h2><p>We want you to feel confident at every step—from your first conversation to understanding your care plan.</p><a className="btn btn-light" href={`https://wa.me/${phone.replace('+','')}?text=${encodeURIComponent('Hello, I would like to enquire about a dental appointment.')}`} target="_blank" rel="noreferrer">Chat with our team <MessageCircle size={17}/></a></div><div className="feature-points reveal"><div><span>01</span><section><b>We listen first</b><p>Your concerns and goals help shape the conversation.</p></section></div><div><span>02</span><section><b>Clarity at every step</b><p>Understand your options before deciding on treatment.</p></section></div><div><span>03</span><section><b>Care that feels personal</b><p>A considerate approach to your dental visit.</p></section></div></div></div></section>

      <section className="review-section section"><div className="review-card reveal"><div className="quote-mark">“</div><div className="eyebrow">A TRUSTED LOCAL CLINIC</div><div className="rating-big">4.9 <span>★★★★★</span></div><h2>Smiles speak.<br/><em>Trust matters.</em></h2><p>Rated 4.9 out of 5 on Google, based on 245 reviews.</p><a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Dr.+Hetal%27s+Advance+Dentistree+Surat" target="_blank" rel="noreferrer">Find us on Google <ArrowUpRight size={17}/></a></div><div className="review-image reveal"><img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=85" alt="Patient smiling after dental care"/><div className="review-image-label"><Star size={17} fill="currentColor"/> 4.9 Google rating</div></div></section>

      <section className="visit section" id="visit"><div className="visit-heading reveal"><div className="eyebrow">WE'RE EASY TO FIND</div><h2>Let's take care<br/><em>of your smile.</em></h2><p>Get in touch to enquire about an appointment or find our clinic in Adajan, Surat.</p><a className="btn btn-primary" href={`tel:${phone}`}><Phone size={17}/> Call to book <ArrowUpRight size={17}/></a></div><div className="visit-details reveal"><div className="detail-row"><span className="detail-icon"><MapPin/></span><div><small>OUR LOCATION</small><b>222, Marvella Business Hub</b><p>Opposite Pal RTO, Adajan,<br/>Surat, Gujarat 394510</p><a href="https://www.google.com/maps/search/?api=1&query=222+Marvella+Business+Hub+Pal+RTO+Adajan+Surat" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={14}/></a></div></div><div className="detail-row"><span className="detail-icon"><Clock3/></span><div><small>CLINIC HOURS</small><b>Monday – Saturday</b><p>9:00 AM – 1:00 PM<br/>4:00 PM – 8:00 PM</p><span className="closed-note">Sunday: Closed</span></div></div><div className="detail-row"><span className="detail-icon"><Phone/></span><div><small>CALL THE CLINIC</small><b>+91 81549 30063</b><p>Speak with us about your visit.</p><a href={`tel:${phone}`}>Call now <ArrowUpRight size={14}/></a></div></div></div></section>
    </main>
    <footer><div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-icon"><Smile size={25}/></span><span><b>Dr. Hetal's</b><small>ADVANCE DENTISTREE</small></span></a><p>Thoughtful dental care for healthier, happier smiles.</p><a className="footer-top" href="#home">Back to top ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Dr. Hetal's Advance Dentistree. All rights reserved.</span><span>Made for brighter smiles.</span></div></footer>
    <div className="social-dock"><a className="dock-call" href={`tel:${phone}`} aria-label="Call clinic"><Phone/></a><a className="dock-wa" href={`https://wa.me/${phone.replace('+','')}?text=${encodeURIComponent('Hello, I would like to enquire about a dental appointment.')}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle/></a><a className="dock-map" href="https://www.google.com/maps/search/?api=1&query=Dr.+Hetal%27s+Advance+Dentistree+Surat" target="_blank" rel="noreferrer" aria-label="Find clinic"><MapPin/></a></div>
  </div>
}
createRoot(document.getElementById('root')).render(<App/>);