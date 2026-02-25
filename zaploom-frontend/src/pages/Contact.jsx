import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { settingsAPI, contactAPI } from '../services/api';

const Contact = () => {
  const [settings, setSettings] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    settingsAPI.get()
      .then(res => setSettings(res.data))
      .catch(err => console.error('Error fetching settings:', err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      await contactAPI.submit(formData);
      setStatus({ type: 'success', message: 'Thank you! Your message has been sent.' });
      setFormData({ name: '', email: '', phone: '', organization: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again later.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ***** Breadcrumb Area Start ***** */}
      <div className="breadcrumb-area">
        <div className="container h-100">
          <div className="row h-100 align-items-end">
            <div className="col-12">
              <div className="breadcumb--con">
                <h2 className="title">Contact</h2>
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/"><i className="fa fa-home" /> Home</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">Contact</li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
        </div>
        <div className="breadcrumb-bg-curve">
          <img src="/assets/img/core-img/curve-5.png" alt="" />
        </div>
      </div>

      <section className="uza-contact-area section-padding-80">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-12 col-lg-8">
              <div className="uza-contact-form mb-80">
                <div className="contact-heading mb-50">
                  <h4>Thank you for your interest. <br />Please fill out the form below to inquire about our services.</h4>
                </div>
                {status.message && (
                  <div className={`alert ${status.type === 'success' ? 'alert-success' : 'alert-danger'} mb-4`}>
                    {status.message}
                  </div>
                )}
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="form-group">
                        <input type="text" className="form-control mb-30" name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="form-group">
                        <input type="email" className="form-control mb-30" name="email" value={formData.email} onChange={handleChange} placeholder="Email" required />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="form-group">
                        <input type="text" className="form-control mb-30" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="form-group">
                        <input type="text" className="form-control mb-30" name="organization" value={formData.organization} onChange={handleChange} placeholder="Organization" />
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-group">
                        <textarea className="form-control mb-30" name="message" value={formData.message} onChange={handleChange} rows={8} placeholder="Message" required />
                      </div>
                    </div>
                    <div className="col-12">
                      <button className="btn uza-btn btn-3 mt-15" disabled={loading}>
                        {loading ? 'Sending...' : 'Contact Us'}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            <div className="col-12 col-lg-3">
              <div className="contact-sidebar-area mb-80">
                <div className="single-contact-card mb-50">
                  <h4>Contact Us</h4>
                  <h3>{settings?.phone || "(+91) 8200923860"}</h3>
                  <h6>{settings?.email || "info@zaploom.in"}</h6>
                  <h6>{settings?.officeHours || "Mon - Fri: 9:00 AM - 6:00 PM"}</h6>
                </div>

                {settings?.offices?.map((office, idx) => (
                  <div key={idx} className="single-contact-card mb-50">
                    <h4>{office.city}</h4>
                    <h3>{office.phone}</h3>
                    <h6>{office.address} <br />{office.email}</h6>
                  </div>
                ))}

                {!settings?.offices?.length && (
                  <div className="single-contact-card mb-50">
                    <h4>Main Office</h4>
                    <h6 style={{ fontWeight: 'bold', color: '#007bff' }}>{settings?.address || "406, Square One Commercial, Bhimrad-Althan Rd, Apcha Nagar, Surat, Gujarat 395017"}</h6>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-12">
              <div className="google-maps">
                <iframe
                  src={settings?.mapEmbedUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.330461449964!2d72.79827717752282!3d21.139243233816636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0521d4af189fb%3A0xb0cfb3a64c1b923d!2sSquare%20One%20Commercial!5e0!3m2!1sen!2sin!4v1771999383898!5m2!1sen!2sin"}
                  allowFullScreen
                  title="Location Map"
                  style={{ border: 0, width: '100%', height: '450px' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-line" />
    </>
  );
};

export default Contact;
