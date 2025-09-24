import {useState} from "react";
import "./Navbar.css";

export default function Navbar(){
    const [open,setOpen]=useState(false);
    const links = [
        {id:"home",label:"Home"},
        {id:"about",label:"More About Me"},
        {id:"projects",label:"Projects"},
        {id:"contact",label:"Contact"},
    ];
    return (
        <header className="navbar">
            <a href="#home" className="navbar-logo">
                MyLogo
            </a>
            {/* Menu button for mobile */}
            <button className="menu-toggle" onClick={() => setOpen((prev) => !prev)}>
                {open ? "✕" : "☰"}
            </button>
            {/* Desktop nav */}
            <ul className="navbar-links">
                {links.map((link)=>(
                    <li key={link.id}>
                        <a href={`#${link.id}`}>{link.label}</a>
                    </li>
                ))}
            </ul>
            {/* Mobile dropdown */}
            {open && (
                <div className="navbar-mobile">
                    {links.map((link)=>(
                        <a key={link.id} href={`#${link.id}`} onClick={() => setOpen(false)}>{link.label}</a>
                    ))}
                </div>
            )}

        </header>
    );
}