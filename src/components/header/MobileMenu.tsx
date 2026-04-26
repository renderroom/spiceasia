'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const MobileMenu = () => {
    const [openMenuIndex, setOpenMenuIndex] = useState<number | null>(null);

    const toggleMenu = (index: number) => {
        setOpenMenuIndex(prev => (prev === index ? null : index));
    };

    return (
        <nav className="nav-main mainmenu-nav mt--30">
            <ul className="mainmenu metismenu" id="mobile-menu-active">

                {/* Home */}
                <li><Link className="main" href="/">Home</Link></li>

                {/* About */}
                <li><Link className="main" href="/about">About</Link></li>

                {/* Pages */}
                <li className={`has-droupdown ${openMenuIndex === 1 ? 'mm-active' : ''}`}>
                    <a href="#" className="main" onClick={() => toggleMenu(1)}>Pages</a>
                    <ul className={`submenu mm-collapse ${openMenuIndex === 1 ? 'mm-show' : ''}`}>
                        <li><Link className="mobile-menu-link" href="/about">About</Link></li>
                        <li><Link className="mobile-menu-link" href="/contact">Contact</Link></li>
                        <li><Link className="mobile-menu-link" href="/register">Register</Link></li>
                        <li><Link className="mobile-menu-link" href="/login">Login</Link></li>
                        <li><Link className="mobile-menu-link" href="/privacy-policy">Privacy Policy</Link></li>
                        <li><Link className="mobile-menu-link" href="/terms-condition">Terms Condition</Link></li>
                    </ul>
                </li>

                {/* Shop */}
                <li><Link className="main" href="/shop">Shop</Link></li>

                {/* Contact */}
                <li><Link className="main" href="/contact">Contact Us</Link></li>

            </ul>
        </nav>
    );
};

export default MobileMenu;