"use client";

import { useState, useEffect } from "react";

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    "name": "",
    "email": "",
    "phone": "",
    "vehicle_make": "",
    "vehicle_model": "",
    "vehicle_year": "",
    "services_needed": "",
    "symptoms_issues": "",
    "preferred_date": "",
    "preferred_time": "",
    "contact_method": ""
});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus('success');
        setFormData({
    "name": "",
    "email": "",
    "phone": "",
    "vehicle_make": "",
    "vehicle_model": "",
    "vehicle_year": "",
    "services_needed": "",
    "symptoms_issues": "",
    "preferred_date": "",
    "preferred_time": "",
    "contact_method": ""
});
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen">

      <nav className="fixed top-0 w-full backdrop-blur-xl z-50 border-b py-4" style={{ borderColor: "#334155", background: "#0f172add" }}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold gradient-text">AutoFix Scheduler</h1>
          <div className="hidden md:flex gap-6 items-center">
            <a href="#features">Features</a>
            <a href="#testimonials">Reviews</a>
            <a href="#contact">Contact</a>
            <button className="rounded-xl px-6 py-2 font-semibold" style={{ background: "#6366f1" }}>Get Started</button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        <section className="text-center py-32 min-h-screen flex items-center justify-center">
          <div className="max-w-6xl mx-auto px-6">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">AutoFix Scheduler – Your Trusted Local Auto Repair Experts</h1>
            <p className="text-xl md:text-3xl opacity-90 mb-10">Fast, reliable, and certified auto repair services to keep your vehicle running smoothly.</p>
            <div className="flex gap-4 justify-center">
              <button className="rounded-xl px-12 py-6 text-xl font-bold" style={{ background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)" }}>Schedule an Appointment</button>
              <button className="rounded-xl border-2 px-12 py-6 text-xl font-semibold glass-effect" style={{ borderColor: "#334155" }}>Learn More About Us</button>
            </div>
          </div>
        </section>

        <section id="features" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Features</h2>
          <p className="text-xl text-center opacity-80 mb-12">Everything you need</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">🛠️</div><h3 className="text-2xl font-bold mb-3">Certified Technicians</h3><p className="opacity-80">Our team of ASE-certified professionals bring expert knowledge and attention to every service.</p></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">⏱️</div><h3 className="text-2xl font-bold mb-3">Convenient Online Scheduling</h3><p className="opacity-80">Easily schedule your appointment online at a time that works best for you.</p></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">🔧</div><h3 className="text-2xl font-bold mb-3">Wide Range of Services</h3><p className="opacity-80">Whether it's a simple oil change or complex engine diagnostics, we can handle all your automotive repair needs.</p></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">🛡️</div><h3 className="text-2xl font-bold mb-3">Warranty Backed Repairs</h3><p className="opacity-80">Our repairs are backed by a 24-month/24,000-mile warranty for your peace of mind.</p></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">⭐</div><h3 className="text-2xl font-bold mb-3">Customer-Focused Approach</h3><p className="opacity-80">Read our glowing customer reviews and discover why locals trust AutoFix Scheduler.</p></div>
          </div>
        </section>

        <section id="testimonials" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Reviews</h2>
          <p className="text-xl text-center opacity-80 mb-12">What people say</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-2xl mb-4">⭐⭐⭐⭐⭐</div><p className="mb-6 italic">"AutoFix Scheduler made it so easy to book an appointment online. The service was quick and professional, and my car runs better than ever!"</p><div><div className="font-bold">Sarah Thompson</div><div className="opacity-70">Customer</div></div></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-2xl mb-4">⭐⭐⭐⭐⭐</div><p className="mb-6 italic">"I trust AutoFix Scheduler for all my fleet vehicle maintenance. Their certified technicians and reliable repairs keep my business running smoothly."</p><div><div className="font-bold">James Rodriguez</div><div className="opacity-70">Local Business Owner</div></div></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-2xl mb-4">⭐⭐⭐⭐</div><p className="mb-6 italic">"The team at AutoFix Scheduler is amazing! They explained everything in detail and didn’t try to upsell me. Great service!"</p><div><div className="font-bold">Amy Nguyen</div><div className="opacity-70">Customer</div></div></div>
          </div>
        </section>

        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Get In Touch</h2>
          <div className="glass-effect rounded-2xl p-12 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div><label className="block mb-2 font-semibold">Full Name</label><input type="text" name="name" required value={formData.name} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="John Doe" /></div>
<div><label className="block mb-2 font-semibold">Email</label><input type="email" name="email" required value={formData.email} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="email@example.com" /></div>
<div><label className="block mb-2 font-semibold">Phone Number</label><input type="tel" name="phone" required value={formData.phone} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="123-456-7890" /></div>
<div><label className="block mb-2 font-semibold">Vehicle Make</label><input type="text" name="vehicle_make" required value={formData.vehicle_make} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="Toyota" /></div>
<div><label className="block mb-2 font-semibold">Vehicle Model</label><input type="text" name="vehicle_model" required value={formData.vehicle_model} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="Camry" /></div>
<div><label className="block mb-2 font-semibold">Vehicle Year</label><input type="number" name="vehicle_year" required value={formData.vehicle_year} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="2023" /></div>
<div><label className="block mb-2 font-semibold">Services Needed</label><input type="text" name="services_needed" required value={formData.services_needed} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="" /></div>
<div><label className="block mb-2 font-semibold">Symptoms/Issues</label><textarea name="symptoms_issues"  value={formData.symptoms_issues} onChange={handleFormChange} rows="5" className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="Describe any issues you're experiencing..."></textarea></div>
<div><label className="block mb-2 font-semibold">Preferred Date</label><input type="text" name="preferred_date" required value={formData.preferred_date} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="" /></div>
<div><label className="block mb-2 font-semibold">Preferred Time</label><input type="text" name="preferred_time" required value={formData.preferred_time} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="" /></div>
<div><label className="block mb-2 font-semibold">Preferred Contact Method</label><input type="text" name="contact_method" required value={formData.contact_method} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="" /></div>
              {submitStatus === "success" && <div className="rounded-xl p-5 text-center font-semibold" style={{ background: "#10b981", color: "white" }}>✓ Submitted!</div>}
              {submitStatus === "error" && <div className="rounded-xl p-5 text-center font-semibold" style={{ background: "#ef4444", color: "white" }}>✗ Error!</div>}
              <button type="submit" disabled={isSubmitting} className="w-full rounded-xl px-8 py-5 text-xl font-bold" style={{ background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)" }}>
                {isSubmitting ? "⏳ Submitting..." : "🚀 Submit"}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t py-12" style={{ borderColor: "#334155" }}>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="opacity-60">© 2024 AutoFix Scheduler • Built with AI</p>
        </div>
      </footer>
    </div>
  );
}
