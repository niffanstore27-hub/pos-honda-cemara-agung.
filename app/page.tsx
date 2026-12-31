'use client';
import { useMemo, useState } from 'react';
import { ArrowRight, Bike, CheckCircle2, ChevronDown, CircleHelp, Clock3, MapPin, Menu, MessageCircle, Phone, Search, ShieldCheck, SlidersHorizontal, Sparkles, X, Calculator, FileText, Truck, Instagram, Facebook } from 'lucide-react';

const WA_NUMBER = '628812277642'; // WhatsApp resmi POS Honda Cemara Agung

const bikes = [
  {
    name: 'New Honda BeAT CBS',
    type: 'Matic',
    price: 'Mulai Rp 18 jutaan',
    dp: 'Rp 700 ribu',
    tag: 'Favorit',
    img: '/api/honda-image?model=beat',
    desc: 'Lincah, irit, dan nyaman untuk aktivitas harian.'
  },
  {
    name: 'Honda BeAT Street',
    type: 'Matic',
    price: 'Mulai Rp 19 jutaan',
    dp: 'Rp 800 ribu',
    tag: 'Urban Style',
    img: '/api/honda-image?model=street',
    desc: 'Gaya street yang ekspresif untuk perjalanan harian.'
  },
  {
    name: 'Honda Scoopy',
    type: 'Matic',
    price: 'Mulai Rp 22 jutaan',
    dp: 'Rp 1,4 juta',
    tag: 'Stylish',
    img: '/api/honda-image?model=scoopy',
    desc: 'Desain ikonik dengan sentuhan modern.'
  },
  {
    name: 'Honda Vario 125',
    type: 'Matic',
    price: 'Hubungi sales',
    dp: 'Promo spesial',
    tag: 'Sporty',
    img: '/api/honda-image?model=vario',
    desc: 'Performa responsif dengan tampilan sporty.'
  },
  {
    name: 'Honda PCX 160',
    type: 'Premium',
    price: 'Hubungi sales',
    dp: 'Promo spesial',
    tag: 'Premium',
    img: '/api/honda-image?model=pcx',
    desc: 'Kenyamanan premium untuk perjalanan lebih jauh.'
  },
  {
    name: 'Honda Genio',
    type: 'Matic',
    price: 'Hubungi sales',
    dp: 'Promo spesial',
    tag: 'Compact',
    img: '/api/honda-image?model=genio',
    desc: 'Ringan, stylish, dan mudah dikendarai.'
  },
];

const wa = (message:string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
export default function Home(){
 const [menu,setMenu]=useState(false),[query,setQuery]=useState(''),[category,setCategory]=useState('Semua'),[dp,setDp]=useState('700000'),[tenor,setTenor]=useState('35'),[motor,setMotor]=useState('New Honda BeAT CBS'),[faq,setFaq]=useState(0);
 const filtered=useMemo(()=>bikes.filter(b=>(category==='Semua'||b.type===category)&&b.name.toLowerCase().includes(query.toLowerCase())),[query,category]);
 const estimate=Math.round((Number(dp)*0.55+12500000)/Number(tenor));
 const scroll=(id:string)=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMenu(false)};
 return <main>
  <div className="topline"><div className="wrap topline-inner"><span><MapPin size={13}/> Bandung Raya & sekitarnya</span><span>Dealer Motor Honda • POS Honda Cemara Agung</span><a href={wa('Halo POS Honda Cemara Agung, saya ingin konsultasi pembelian motor Honda.')}> <MessageCircle size={13}/> Konsultasi WhatsApp</a></div></div>
  <header className="header"><div className="wrap nav"><a className="brand" href="#home"><span className="brand-mark">CAM</span><span><b>POS HONDA</b><small>CEMARA AGUNG</small></span></a><nav className={menu?'nav-links open':'nav-links'}><a onClick={()=>scroll('home')}>Beranda</a><a onClick={()=>scroll('katalog')}>Katalog Motor</a><a onClick={()=>scroll('promo')}>Promo</a><a onClick={()=>scroll('simulasi')}>Simulasi Kredit</a><a onClick={()=>scroll('tentang')}>Tentang Kami</a><a onClick={()=>scroll('kontak')}>Kontak</a></nav><a className="nav-cta" href={wa('Halo, saya ingin tanya promo motor Honda.')}>Hubungi Sales <ArrowRight size={16}/></a><button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Buka menu">{menu?<X/>:<Menu/>}</button></div></header>
  <section className="hero" id="home"><div className="hero-glow"/><div className="wrap hero-grid"><div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> SAATNYA PUNYA MOTOR IMPIAN</div><h1>Perjalanan Baru,<br/><em>Semangat Baru.</em></h1><p>Temukan motor Honda favoritmu dengan promo menarik, pilihan kredit fleksibel, dan pendampingan dari tim sales kami.</p><div className="hero-actions"><button className="btn-primary" onClick={()=>scroll('katalog')}>Jelajahi Motor <ArrowRight size={17}/></button><a className="btn-ghost" href={wa('Halo, saya ingin konsultasi motor Honda.') }><MessageCircle size={17}/> Konsultasi Gratis</a></div><div className="hero-proof"><div className="proof-avatars"><span>CAM</span><span>AH</span><span>✓</span></div><div><b>Pelayanan ramah & mudah</b><small>Temani proses dari tanya sampai unit diterima</small></div></div></div><div className="hero-visual"><div className="hero-image"/><div className="hero-stamp"><span>PROMO</span><b>DP RINGAN</b><small>Hubungi sales untuk detail</small></div><div className="hero-caption"><span className="red-dot"/> HONDA • MOVE WITH CONFIDENCE</div></div></div><div className="hero-bottom wrap"><span>01 / 04</span><div className="hero-line"><i/></div><span>EXPLORE YOUR RIDE</span></div></section>
  <section className="benefits"><div className="wrap benefit-grid"><div><span className="benefit-icon"><ShieldCheck/></span><span><b>Proses dibantu sales</b><small>Konsultasi dari awal</small></span></div><div><span className="benefit-icon"><Calculator/></span><span><b>Simulasi kredit</b><small>Sesuaikan kemampuan</small></span></div><div><span className="benefit-icon"><Truck/></span><span><b>Info pengiriman</b><small>Tanyakan area layanan</small></span></div><div><span className="benefit-icon"><Clock3/></span><span><b>Respons cepat</b><small>Melalui WhatsApp</small></span></div></div></section>
  <section className="section wrap" id="katalog"><div className="section-head"><div><div className="eyebrow red">PILIHAN UNTUK SETIAP PERJALANAN</div><h2>Temukan <em>Motor Impianmu</em></h2><p>Jelajahi pilihan motor Honda dan temukan yang paling cocok untuk kebutuhanmu.</p></div><a className="text-link" href={wa('Halo, saya ingin melihat katalog lengkap motor Honda.')}>Tanya semua tipe <ArrowRight size={16}/></a></div><div className="catalog-tools"><div className="searchbox"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari motor Honda..."/></div><div className="filters"><SlidersHorizontal size={16}/>{['Semua','Matic','Premium'].map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div></div><div className="bike-grid">{filtered.map((b,i)=><article className="bike-card" key={b.name}><div className="bike-photo"><img src={b.img} alt="Ilustrasi motor"/><span className="bike-tag">{b.tag}</span><button className="round-arrow" onClick={()=>{setMotor(b.name);scroll('simulasi')}} aria-label="Pilih motor"><ArrowRight size={18}/></button></div><div className="bike-info"><div className="bike-type">HONDA • {b.type.toUpperCase()}</div><h3>{b.name}</h3><p>{b.desc}</p><div className="bike-price"><span>Promo DP mulai</span><b>{b.dp}</b></div><a href={wa(`Halo, saya tertarik dengan ${b.name}. Mohon info promo dan simulasi kreditnya.`)} className="bike-link">Tanya promo <ArrowRight size={15}/></a></div></article>)}</div>{filtered.length===0&&<div className="empty">Motor tidak ditemukan. Coba kata kunci lain.</div>}</section>
  <section className="promo-section" id="promo"><div className="wrap promo-grid"><div className="promo-copy"><div className="eyebrow">PENAWARAN PILIHAN CAM</div><h2>Waktunya Upgrade<br/><em>Perjalananmu.</em></h2><p>Dapatkan informasi promo uang muka dan pilihan tenor untuk motor Honda favoritmu. Promo dapat berubah mengikuti periode dan persetujuan pembiayaan.</p><a href={wa('Halo, mohon info promo terbaru POS Honda Cemara Agung.') } className="btn-light">Cek Promo Sekarang <ArrowRight size={17}/></a><small>*Syarat dan ketentuan berlaku. Konfirmasi promo aktif kepada sales.</small></div><div className="promo-art"><div className="promo-circle"/><div className="promo-card"><span>CAM SPECIAL OFFER</span><b>DP MULAI</b><strong>700<span>RB</span></strong><small>Untuk tipe & program tertentu</small><div className="promo-card-line"/></div><div className="promo-side">RIDE YOUR WAY · 2026</div></div></div></section>
  <section className="section wrap calculator-section" id="simulasi"><div className="calc-intro"><div className="eyebrow red">RENCANAKAN PEMBELIANMU</div><h2>Simulasi Kredit<br/><em>Lebih Terarah.</em></h2><p>Atur pilihan motor, uang muka, dan tenor untuk melihat estimasi cicilan. Angka ini hanya ilustrasi awal, bukan penawaran pembiayaan resmi.</p><div className="calc-note"><ShieldCheck size={18}/><span>Tim sales akan membantu cek program dan persyaratan yang sesuai.</span></div></div><div className="calc-card"><div className="calc-top"><span><Calculator size={18}/> KALKULATOR KREDIT</span><span className="live-dot">● ESTIMASI</span></div><label>Pilih motor</label><select value={motor} onChange={e=>setMotor(e.target.value)}>{bikes.map(b=><option key={b.name}>{b.name}</option>)}</select><div className="calc-row"><label>Uang muka (DP)</label><b>Rp {Number(dp).toLocaleString('id-ID')}</b></div><input className="range" type="range" min="700000" max="10000000" step="100000" value={dp} onChange={e=>setDp(e.target.value)}/><div className="range-label"><span>Rp 700 ribu</span><span>Rp 10 juta</span></div><label>Tenor cicilan</label><div className="tenors">{['11','17','23','29','35'].map(t=><button key={t} className={tenor===t?'selected':''} onClick={()=>setTenor(t)}>{t} bln</button>)}</div><div className="estimate"><span>Estimasi cicilan per bulan</span><b>Rp {estimate.toLocaleString('id-ID')}</b><small>Ilustrasi sederhana. Nilai aktual mengikuti harga OTR, bunga, biaya, dan hasil analisis leasing.</small></div><a className="btn-primary full" href={wa(`Halo, saya ingin konsultasi simulasi kredit. Motor: ${motor}. DP: Rp ${Number(dp).toLocaleString('id-ID')}. Tenor: ${tenor} bulan. Mohon info angsuran resmi.`)}>Kirim simulasi ke WhatsApp <ArrowRight size={17}/></a></div></section>
  <section className="process"><div className="wrap"><div className="center-head"><div className="eyebrow red">MUDAH DALAM 3 LANGKAH</div><h2>Mulai dari Tanya,<br/><em>Sampai Motor Tiba.</em></h2></div><div className="steps"><div><span>01</span><MessageCircle/><h3>Konsultasi</h3><p>Pilih motor dan diskusikan promo bersama sales kami.</p></div><div><span>02</span><FileText/><h3>Pengajuan</h3><p>Tim membantu menjelaskan dokumen dan proses pembiayaan.</p></div><div><span>03</span><Bike/><h3>Terima Unit</h3><p>Setelah proses disetujui, atur jadwal penerimaan unit.</p></div></div></div></section>
  <section className="section wrap about" id="tentang"><div className="about-image"><div className="about-image-inner"><span>CAM</span><b>YOUR HONDA<br/>JOURNEY STARTS HERE</b></div></div><div className="about-copy"><div className="eyebrow red">KENALI KAMI</div><h2>Lebih Dekat,<br/><em>Lebih Mudah.</em></h2><p>POS Honda Cemara Agung hadir untuk membantu kebutuhan pembelian sepeda motor Honda dengan pelayanan yang komunikatif, informasi promo, dan pendampingan proses kredit.</p><div className="about-points"><span><CheckCircle2/> Konsultasi pilihan unit</span><span><CheckCircle2/> Informasi promo & simulasi</span><span><CheckCircle2/> Bantuan proses pengajuan</span></div><a className="text-link" href={wa('Halo, saya ingin mengenal layanan POS Honda Cemara Agung.')}>Kenali layanan kami <ArrowRight size={16}/></a></div></section>
  <section className="faq-section"><div className="wrap faq-grid"><div><div className="eyebrow red">ADA YANG INGIN DITANYAKAN?</div><h2>Pertanyaan yang<br/><em>Sering Ditanyakan.</em></h2><p>Belum menemukan jawaban? Tim kami siap membantu melalui WhatsApp.</p><a href={wa('Halo, saya ada pertanyaan seputar pembelian motor Honda.')} className="btn-primary">Tanya Tim Sales <MessageCircle size={17}/></a></div><div className="faq-list">{[{q:'Apa saja syarat pengajuan kredit?',a:'Persyaratan umum dapat mencakup KTP, Kartu Keluarga, dan dokumen pendukung sesuai kebijakan perusahaan pembiayaan. Sales akan menginformasikan persyaratan terbaru.'},{q:'Apakah bisa konsultasi sebelum mengajukan kredit?',a:'Tentu. Konsumen dapat berkonsultasi mengenai tipe motor, estimasi DP, tenor, dan dokumen sebelum memutuskan pengajuan.'},{q:'Apakah tersedia pengiriman unit?',a:'Silakan tanyakan ketersediaan dan cakupan pengiriman kepada tim sales. Area dan ketentuan pengiriman perlu dikonfirmasi terlebih dahulu.'},{q:'Apakah nominal DP di website selalu berlaku?',a:'DP dan promo dapat berubah sesuai periode, tipe motor, wilayah, stok, serta hasil analisis perusahaan pembiayaan. Konfirmasi nominal terbaru kepada sales.'}].map((f,i)=><div className="faq-item" key={f.q}><button onClick={()=>setFaq(faq===i?-1:i)}><span>{f.q}</span>{faq===i?<X size={18}/>:<ChevronDown size={18}/>}</button>{faq===i&&<p>{f.a}</p>}</div>)}</div></div></section>
  <section className="contact-section" id="kontak"><div className="wrap contact-box"><div><div className="eyebrow">SIAP MENEMUKAN MOTOR IMPIAN?</div><h2>Mari Mulai<br/><em>Perjalananmu.</em></h2><p>Hubungi tim POS Honda Cemara Agung untuk informasi unit, promo, dan simulasi kredit.</p></div><a href={wa('Halo POS Honda Cemara Agung, saya ingin konsultasi pembelian motor Honda.')} className="btn-light"><MessageCircle size={18}/> Chat WhatsApp Sekarang <ArrowRight size={17}/></a></div></section>
  <footer className="footer"><div className="wrap footer-grid"><div><a className="brand footer-brand" href="#home"><span className="brand-mark">CAM</span><span><b>POS HONDA</b><small>CEMARA AGUNG</small></span></a><p>Teman perjalanan untuk menemukan motor Honda impianmu.</p></div><div><b>Navigasi</b><a onClick={()=>scroll('katalog')}>Katalog Motor</a><a onClick={()=>scroll('promo')}>Promo</a><a onClick={()=>scroll('simulasi')}>Simulasi Kredit</a></div><div><b>Hubungi Kami</b><a href={wa('Halo POS Honda Cemara Agung.') }><MessageCircle size={15}/> WhatsApp Sales</a><span><MapPin size={15}/> Bandung Raya, Jawa Barat</span><span><Clock3 size={15}/> Jam layanan: konfirmasi sales</span></div><div><b>Ikuti Kami</b><div className="socials"><a href="#kontak"><Instagram/></a><a href="#kontak"><Facebook/></a></div><a href="/admin" className="admin-link">Admin Dashboard ↗</a></div></div><div className="wrap footer-bottom"><span>© 2026 POS Honda Cemara Agung. Konsep website dealer.</span><span>Harga, promo, dan simulasi wajib dikonfirmasi.</span></div></footer>
  <a className="wa-float" href={wa('Halo, saya ingin konsultasi motor Honda.')} aria-label="WhatsApp"><MessageCircle size={23}/><span>Chat Sales</span></a>
 </main>
}
