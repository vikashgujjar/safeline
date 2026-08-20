'use client';
import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { COMPANY_NAME } from '@/lib/site';

const PackingQuoteForm = ({ 
  title = "Packing Quote", 
  subtitle = "Get an estimate for your items", 
  icon = "fa-box-open",
  moveType = "Packing Unpacking Services"
}) => {
  const [loader, setLoader] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    materialType: '',
    pickupArea: '',
    quantity: '',
    date: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Required';
    if (!formData.phone.trim()) newErrors.phone = 'Required';
    if (!formData.date) newErrors.date = 'Required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      Swal.fire({ icon: 'error', title: 'Validation Error', text: 'Please fill in all required fields.', confirmButtonColor: '#004F80' });
      return;
    }
    setLoader(true);

    const form = e.currentTarget;
    const formDataEntries = new FormData(form);
    const data = Object.fromEntries(formDataEntries.entries());

    const payload = {
      company: COMPANY_NAME,
      company_name: COMPANY_NAME,
      name: data.name || '',
      phone: data.phone || '',
      email: 'N/A',
      serviceType: data.materialType || moveType,
      message: `Material Type: ${data.materialType || ''}\nPickup Area: ${data.pickupArea || ''}\nQuantity: ${data.quantity || ''}\nPreferred Date: ${data.date || ''}`,
      mail_to: 'bhrigugujjar@gmail.com',
    };

    try {
      const response = await fetch('https://mail.futuretouch.org/api/send-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        form.reset();
        setFormData({ name: '', phone: '', materialType: '', pickupArea: '', quantity: '', date: '' });
        window.location.href = '/thank-you';
      } else {
        Swal.fire('Error', 'Failed to send message. Please try again.', 'error');
      }
    } catch (error) {
      console.error(error);
      Swal.fire('Error', 'Something went wrong!', 'error');
    } finally {
      setLoader(false);
    }
  };

  const handleDateClick = (e) => {
    try { e.target.showPicker(); } catch (err) {}
  };

  return (
    <div className="mp-hero-qcard">
      <div className="mp-qcard-head">
        <i className={`fa-solid ${icon}`} />
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="mp-qcard-body">
        <div className="mp-field">
          <label>YOUR FULL NAME</label>
          <input type="text" name="name" placeholder="Enter full name" value={formData.name} onChange={handleChange} style={errors.name ? { borderColor: 'red' } : {}} />
        </div>
        <div className="mp-row2">
          <div className="mp-field">
            <label>PHONE NUMBER</label>
            <input type="tel" name="phone" placeholder="+91 00000 00000" value={formData.phone} onChange={handleChange} style={errors.phone ? { borderColor: 'red' } : {}} />
          </div>
          <div className="mp-field">
            <label>MATERIAL TYPE</label>
            <select name="materialType" value={formData.materialType} onChange={handleChange}>
              <option value="">Select Primary Type</option>
              <option>Household Goods</option>
              <option>Fragile / Glassware</option>
              <option>Electronic Equipment</option>
              <option>Industrial Machinery</option>
            </select>
          </div>
        </div>
        <div className="mp-row2">
          <div className="mp-field">
            <label>PICKUP AREA</label>
            <input type="text" name="pickupArea" placeholder="Sector/Location" value={formData.pickupArea} onChange={handleChange} />
          </div>
          <div className="mp-field">
            <label>QUANTITY</label>
            <input type="text" name="quantity" placeholder="Approx no. of items" value={formData.quantity} onChange={handleChange} />
          </div>
        </div>
        <div className="mp-field">
          <label>SERVICE DATE</label>
          <input type="date" name="date" value={formData.date} onChange={handleChange} onClick={handleDateClick} style={errors.date ? { borderColor: 'red' } : {}} />
        </div>
        <button type="submit" disabled={loader} className="mp-submit-btn">
          <i className="fa-solid fa-paper-plane" style={{ marginRight: '8px' }} />
          {loader ? 'Sending...' : 'GET PACKING ESTIMATE'}
        </button>
      </form>
    </div>
  );
};

export default PackingQuoteForm;
