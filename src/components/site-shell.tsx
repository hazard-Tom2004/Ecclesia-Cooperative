"use client";

import Link from "next/link";
import { Menu, X, Leaf, MapPin, Phone, Mail } from "@/components/icons";
import { useState } from "react";

const links = [
  ["Home", "/"], ["About", "/about"], ["Training", "/training"], ["Partnership", "/partnership"], ["Advertisement", "/advertisement"], ["Payments and Donations", "/payments-and-donations"], ["Contact", "/contact"], ["Membership", "/membership"],
] as const;

const motto = "Wealth Creation, the Logical Conclusion of Animal Production";

export function Header() {
  const [open, setOpen] = useState(false);
  return <>
    <div className="topline"><div className="container topline-inner"><span><MapPin size={13} /> Nigeria <span className="topline-divider">/</span> Rooted in community</span><a href="tel:+2347011292508"><Phone size={13} /> +234 701 129 2508</a></div></div>
    <header className="site-header"><nav className="container nav-bar" aria-label="Main navigation">
      <Link className="brand" href="/" aria-label="Ecclesia Cooperative home"><span className="brand-mark"><img src="/logo.jpg" alt="" /></span><span className="brand-word">ECCLESIA<small>{motto}</small></span></Link>
      <button className="menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <div className={`nav-links${open ? " nav-open" : ""}`}>{links.map(([label, href]) => <Link key={href} href={href} className={href === "/membership" ? "nav-cta membership-nav-link" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}</div>
    </nav></header>
  </>;
}

export function Footer() {
  return <footer className="site-footer"><div className="container footer-main"><div className="footer-brand-col"><Link className="brand brand-light" href="/"><span className="brand-mark"><img src="/logo.jpg" alt="" /></span><span className="brand-word">ECCLESIA<small>{motto}</small></span></Link><p>Growing stronger communities through agriculture, shared learning and cooperation.</p></div><div><h3>Explore</h3><div className="footer-links">{links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}</div></div><div><h3>Get in touch</h3><div className="footer-contact"><a href="tel:+2347011292508"><Phone size={15} />+234 701 129 2508</a><a href="tel:+2348166885630"><Phone size={15} />+234 816 688 5630</a><a href="mailto:ecclesiacooperative01@gmail.com"><Mail size={15} />Email the cooperative</a><p className="footer-address"><MapPin size={15} /><span>Dr. Ngozi F. Anurudu<br />Room 310, Animal Science department, Faculty of Agriculture, University of Ibadan, Ibadan Oyo State</span></p></div></div><div className="footer-note"><span className="footer-leaf"><Leaf size={19} /></span><p>Better things grow when we grow them together.</p></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Ecclesia Cooperative</span><span>Agriculture · Cooperation · Community</span></div></footer>;
}
