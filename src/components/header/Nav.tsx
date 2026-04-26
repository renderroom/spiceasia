"use client"
import React from 'react';
import Link from "next/link";
function NavItem() {
    return (
        <div>
            <nav>
                <ul className="parent-nav">
                    <li className="parent">
                        <Link href="/">Home</Link>
                    </li>
                    <li className="parent">
                        <Link href="/about">About</Link>
                    </li>
                    <li className="parent with-megamenu">
                        <Link href="/shop">Shop</Link>
                        {/* <div className="rts-megamenu">
                            <div className="wrapper">
                                <div className="row align-items-center">
                                    <div className="col-lg-8">
                                        <div className="megamenu-item-wrapper">
                                            <div className="single-megamenu-wrapper">
                                                <p className="title">Shop</p>
                                                <ul>
                                                    <li>
                                                        <Link href="/shop">
                                                            Shop Grid
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link className="sub-b" href="/cart">
                                                            Cart
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link className="sub-b" href="/checkout">
                                                            Checkout
                                                        </Link>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4">
                                        <Link
                                            href="/shop"
                                            className="feature-add-megamenu-area"
                                        >
                                            <img
                                                src="assets/images/feature/05.jpg"
                                                alt="feature_product"
                                            />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div> */}
                    </li>
                    <li className="parent has-dropdown">
                        <Link className="nav-link" href="#">
                            Pages
                        </Link>
                        <ul className="submenu">
                            <li>
                                <Link className="sub-b" href="/about">
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link className="sub-b" href="/contact">
                                    Contact
                                </Link>
                            </li>
                            <li>
                                <Link className="sub-b" href="/register">
                                    Register
                                </Link>
                            </li>
                            <li>
                                <Link className="sub-b" href="/login">
                                    Login
                                </Link>
                            </li>
                            <li>
                                <Link className="sub-b" href="/privacy-policy">
                                    Privacy Policy
                                </Link>
                            </li>
                            {/* <li>
                                <Link className="sub-b" href="/cookies-policy">
                                    Cookies Policy
                                </Link>
                            </li> */}
                            <li>
                                <Link className="sub-b" href="/terms-condition">
                                    Terms &amp; Condition
                                </Link>
                            </li>
                        </ul>
                    </li>
                    <li className="parent">
                        <Link href="/contact">Contact</Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
}

export default NavItem;