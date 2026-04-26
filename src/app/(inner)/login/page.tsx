"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import HeaderOne from "@/components/header/HeaderOne";
import ShortService from "@/components/service/ShortService";
import FooterOne from "@/components/footer/FooterOne";
import { loginCustomer } from "@/lib/auth";

const formStyles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: "900px",
  },
  wrapper: {
    padding: "60px 80px",
  },
};

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const email = formData.email?.trim();
    const password = formData.password?.trim();

    if (!email) {
      setMessage({ type: "error", text: "Email is required" });
      setIsSubmitting(false);
      return;
    }

    if (!password) {
      setMessage({ type: "error", text: "Password is required" });
      setIsSubmitting(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage({ type: "error", text: "Please enter a valid email address" });
      setIsSubmitting(false);
      return;
    }

    const result = await loginCustomer(email, password);

    if (result.success && result.customer) {
      setMessage({ type: "success", text: "Login successful! Redirecting..." });
      setFormData({ email: "", password: "" });
      setTimeout(() => {
        router.push("/account");
      }, 1000);
    } else {
      setMessage({ type: "error", text: result.error || "Login failed" });
    }

    setIsSubmitting(false);
  };

  return (
    <div className="demo-one">
      <HeaderOne />
      <div className="rts-navigation-area-breadcrumb bg_light-1">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="navigator-breadcrumb-wrapper">
                <a href="/">Home</a>
                <i className="fa-regular fa-chevron-right" />
                <a className="current">Log In</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section-seperator bg_light-1">
        <div className="container">
          <hr className="section-seperator" />
        </div>
      </div>
      <div className="rts-register-area rts-section-gap bg_light-1">
        <div className="container" style={formStyles.container}>
          <div className="row">
            <div className="col-lg-12">
              <div className="registration-wrapper-1" >
                <div className="logo-area mb--0">
                  <img
                    className="mb--10"
                    src="assets/images-dashboard/logo/spice-asia-logo.png"
                    alt="logo"
                  />
                </div>
                <h3 className="title">Login Into Your Account</h3>
                <form onSubmit={handleSubmit} className="registration-form">
                  <div className="input-wrapper">
                    <label htmlFor="email">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter email address"
                      required
                    />
                  </div>
                  <div className="input-wrapper">
                    <label htmlFor="password">Password *</label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter password"
                      required
                    />
                  </div>
                  {message && (
                    <div
                      style={{
                        padding: "10px 15px",
                        marginBottom: "15px",
                        borderRadius: "4px",
                        backgroundColor: message.type === "success" ? "#d4edda" : "#f8d7da",
                        color: message.type === "success" ? "#155724" : "#721c24",
                      }}
                    >
                      {message.text}
                    </div>
                  )}
                  <button
                    type="submit"
                    className="rts-btn btn-primary"
                    disabled={isSubmitting}
                    style={{ opacity: isSubmitting ? 0.7 : 1 }}
                  >
                    {isSubmitting ? "Logging in..." : "Login Account"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ShortService />
      <FooterOne />
    </div>
  );
}