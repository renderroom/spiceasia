"use client";

import { useState, FormEvent } from "react";
import HeaderOne from "@/components/header/HeaderOne";
import ShortService from "@/components/service/ShortService";
import FooterOne from "@/components/footer/FooterOne";
import { saveCompany, Company } from "@/lib/firestore";

const formStyles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: "900px",
  },
  wrapper: {
    padding: "40px 40px",
  },
  textarea: {
    borderRadius: "5px",
    border: "1px solid #EBEBEB",
    padding: "12px",
    fontSize: "14px",
    width: "100%",
    resize: "vertical",
  },
  select: {
    borderRadius: "5px",
    border: "1px solid #EBEBEB",
    height: "50px",
    padding: "0 12px",
    fontSize: "14px",
    width: "100%",
    backgroundColor: "#fff",
  },
};

export default function RegisterPage() {
  const [formData, setFormData] = useState<Company>({
    companyName: "",
    registrationNo: "",
    businessType: "",
    contactPerson: "",
    designation: "",
    phone: "",
    email: "",
    billingAddress: "",
    shippingAddress: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const email = formData.email?.trim();
    if (!email) {
      setMessage({ type: "error", text: "Email is required" });
      setIsSubmitting(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage({ type: "error", text: "Please enter a valid email address" });
      setIsSubmitting(false);
      return;
    }

    const result = await saveCompany(formData);

    if (result.success) {
      setMessage({ type: "success", text: "Registration successful! We will contact you soon." });
      setFormData({
        companyName: "",
        registrationNo: "",
        businessType: "",
        contactPerson: "",
        designation: "",
        phone: "",
        email: "",
        billingAddress: "",
        shippingAddress: "",
        password: "",
      });
    } else {
      setMessage({ type: "error", text: result.error || "Failed to register. Please try again." });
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
                <a className="current">Register</a>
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
            <div className="col-lg-12 ">
              <div className="registration-wrapper-1" >
                <div className="logo-area mb--0">
                  <img className="mb--10" src="assets/images-dashboard/logo/spice-asia-logo.png" alt="logo" />
                </div>
                <h3 className="title">Registration Form</h3>
                <form onSubmit={handleSubmit} className="registration-form">
                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="input-wrapper">
                        <label htmlFor="companyName">Company Name</label>
                        <input
                          type="text"
                          id="companyName"
                          name="companyName"
                          value={formData.companyName}
                          onChange={handleChange}
                          placeholder="Enter company name"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="input-wrapper">
                        <label htmlFor="registrationNo">Registration No (SSM)</label>
                        <input
                          type="text"
                          id="registrationNo"
                          name="registrationNo"
                          value={formData.registrationNo}
                          onChange={handleChange}
                          placeholder="Enter registration number"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="input-wrapper">
                        <label htmlFor="businessType">Business Type</label>
                        <select
                          id="businessType"
                          name="businessType"
                          value={formData.businessType}
                          onChange={handleChange}
                          style={formStyles.select}
                        >
                          <option value="">Select business type</option>
                          <option value="manufacturer">Manufacturer</option>
                          <option value="distributor">Distributor</option>
                          <option value="wholesaler">Wholesaler</option>
                          <option value="retailer">Retailer</option>
                          <option value="importer">Importer</option>
                          <option value="exporter">Exporter</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="input-wrapper">
                        <label htmlFor="contactPerson">Contact Person</label>
                        <input
                          type="text"
                          id="contactPerson"
                          name="contactPerson"
                          value={formData.contactPerson}
                          onChange={handleChange}
                          placeholder="Enter contact person name"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="input-wrapper">
                        <label htmlFor="designation">Designation</label>
                        <input
                          type="text"
                          id="designation"
                          name="designation"
                          value={formData.designation}
                          onChange={handleChange}
                          placeholder="Enter designation"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="input-wrapper">
                        <label htmlFor="phone">Phone</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Enter phone number"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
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
                    </div>
                    <div className="col-md-6">
                      <div className="input-wrapper">
                        <label htmlFor="billingAddress">Billing Address</label>
                        <textarea
                          id="billingAddress"
                          name="billingAddress"
                          value={formData.billingAddress}
                          onChange={handleChange}
                          placeholder="Enter billing address"
                          rows={1}
                          style={formStyles.textarea}
                        />
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="input-wrapper">
                        <label htmlFor="shippingAddress">Shipping Address</label>
                        <textarea
                          id="shippingAddress"
                          name="shippingAddress"
                          value={formData.shippingAddress}
                          onChange={handleChange}
                          placeholder="Enter shipping address"
                          rows={1}
                          style={formStyles.textarea}
                        />
                      </div>
                    </div>
                  </div>
                  {message && (
                    <div
                      className={`message ${message.type}`}
                      style={{
                        padding: "10px 15px",
                        marginBottom: "15px",
                        marginTop: "20px",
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
                    style={{ opacity: isSubmitting ? 0.7 : 1, marginTop: "40px" }}
                  >
                    {isSubmitting ? "Registering..." : "Register"}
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