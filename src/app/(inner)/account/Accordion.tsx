'use client';

import { useState } from 'react';

interface Customer {
  id: string;
  companyName?: string;
  registrationNo?: string;
  businessType?: string;
  contactPerson?: string;
  designation?: string;
  phone?: string;
  email?: string;
  billingAddress?: string;
  shippingAddress?: string;
  isActive?: boolean;
  isApproved?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

interface AccordionProps {
  customer: Customer | null;
  onLogout: () => void;
}

const AccountTabs = ({ customer, onLogout }: AccordionProps) => {
  const [activeTab, setActiveTab] = useState('account');

  const handleLogout = () => {
    onLogout();
  };

  return (
    <div className="account-tab-area-start rts-section-gap">
      <div className="container-2">
        <div className="row">
          <div className="col-lg-3">
            <div className="nav accout-dashborard-nav flex-column nav-pills me-3" role="tablist">
              <button
                className={`nav-link ${activeTab === 'account' ? 'active' : ''}`}
                onClick={() => setActiveTab('account')}
              >
                <i className="fa-regular fa-user"></i> Account Details
              </button>
              <button
                className={`nav-link ${activeTab === 'address' ? 'active' : ''}`}
                onClick={() => setActiveTab('address')}
              >
                <i className="fa-regular fa-location-dot"></i> My Address
              </button>
              <button
                className={`nav-link ${activeTab === 'order' ? 'active' : ''}`}
                onClick={() => setActiveTab('order')}
              >
                <i className="fa-regular fa-bag-shopping"></i> Order
              </button>
              <button className="nav-link" onClick={() => setActiveTab('logout')}>
                <i className="fa-light fa-right-from-bracket"></i> Log Out
              </button>
            </div>
          </div>
          <div className="col-lg-9 pl--50 pl_md--10 pl_sm--10 pt_md--30 pt_sm--30">
            <div className="tab-content">

              {activeTab === 'order' && (
                <div className="order-table-account">
                  <div className="h2 title">Your Orders</div>
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Order</th>
                          <th>Date</th>
                          <th>Status</th>
                          <th>Total</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>#1357</td>
                          <td>March 45, 2020</td>
                          <td>Processing</td>
                          <td>$125.00 for 2 item</td>
                          <td><a href="#" className="btn-small d-block">View</a></td>
                        </tr>
                        <tr>
                          <td>#2468</td>
                          <td>June 29, 2020</td>
                          <td>Completed</td>
                          <td>$364.00 for 5 item</td>
                          <td><a href="#" className="btn-small d-block">View</a></td>
                        </tr>
                        <tr>
                          <td>#2366</td>
                          <td>August 02, 2020</td>
                          <td>Completed</td>
                          <td>$280.00 for 3 item</td>
                          <td><a href="#" className="btn-small d-block">View</a></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'address' && (
                <div className="shipping-address-billing-address-account">
                  <div className="half">
                    <h2 className="title">Billing Address</h2>
                    <p className="address">
                      {customer?.billingAddress || "No billing address on file"}
                    </p>
                  </div>
                  <div className="half">
                    <h2 className="title">Shipping Address</h2>
                    <p className="address">
                      {customer?.shippingAddress || "No shipping address on file"}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'account' && (
                <form className="account-details-area">
                  <h2 className="title">Account Details</h2>
                  <div className="input-half-area">
                    <div className="single-input">
                      <input type="text" placeholder="Company Name" defaultValue={customer?.companyName || ""} disabled />
                    </div>
                    <div className="single-input">
                      <input type="text" placeholder="Registration No" defaultValue={customer?.registrationNo || ""} disabled />
                    </div>
                  </div>
                  <input type="text" placeholder="Contact Person" defaultValue={customer?.contactPerson || ""} disabled />
                  <input type="text" placeholder="Designation" defaultValue={customer?.designation || ""} disabled />
                  <input type="email" placeholder="Email Address *" defaultValue={customer?.email || ""} disabled />
                  <input type="tel" placeholder="Phone" defaultValue={customer?.phone || ""} disabled />
                  <input type="text" placeholder="Business Type" defaultValue={customer?.businessType || ""} disabled />
                  <div className="mt-4">
                    <p className="text-sm text-gray-500">Contact support to update your account details.</p>
                  </div>
                </form>
              )}

              {activeTab === 'logout' && (
                <div className="logout-confirm-modal">
                  <div className="modal-content">
                    <h3>Confirm Logout</h3>
                    <p>Are you sure you want to log out?</p>
                    <div className="modal-actions">
                      <button className="rts-btn btn-primary" onClick={handleLogout}>
                        Yes, Log Out
                      </button>
                      <button className="rts-btn" onClick={() => setActiveTab('account')}>
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountTabs;