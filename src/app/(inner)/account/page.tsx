"use client"

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import HeaderOne from "@/components/header/HeaderOne";
import ShortService from "@/components/service/ShortService";
import Accordion from "./Accordion";
import FooterOne from "@/components/footer/FooterOne";
import { getStoredCustomer, logoutCustomer, Customer } from "@/lib/auth";

export default function Home() {
    const router = useRouter();
    const [customer, setCustomer] = useState<Customer | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedCustomer = getStoredCustomer();
        if (!storedCustomer) {
            router.push("/login");
            return;
        }
        setCustomer(storedCustomer);
        setLoading(false);
    }, [router]);

    const handleLogout = () => {
        logoutCustomer();
        router.push("/login");
    };

    if (loading) {
        return (
            <div className="demo-one">
                <HeaderOne />
                <div className="rts-section-gap">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12 text-center">
                                <p>Loading...</p>
                            </div>
                        </div>
                    </div>
                </div>
                <FooterOne />
            </div>
        );
    }

    return (
        <div className="demo-one">
            <HeaderOne />

            <>
                <Accordion customer={customer} onLogout={handleLogout} />
            </>

            <ShortService />
            <FooterOne />
        </div>
    );
}