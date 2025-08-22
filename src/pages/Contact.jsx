import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Building2,
  IndianRupee,
  User,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const Contact = () => {
  // Form state
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    propertyType: "",
    budgetMin: "",
    budgetMax: "",
    subject: "",
    message: "",
    agree: false,
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  // Budget display helper
  const budgetHint = useMemo(() => {
    const min = Number(form.budgetMin || 0);
    const max = Number(form.budgetMax || 0);
    if (!min && !max) return "";
    if (min && !max) return `Budget: ₹${min.toLocaleString()}+`;
    if (!min && max) return `Budget: up to ₹${max.toLocaleString()}`;
    return `Budget: ₹${min.toLocaleString()} – ₹${max.toLocaleString()}`;
  }, [form.budgetMin, form.budgetMax]);

  // Update form fields
  const setField = (key, value) => {
    setForm({
      ...form,
      [key]: key === "phone" ? value.replace(/[^\d+ -]/g, "") : value,
    });
  };

  // Form validation
  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    if (!form.phone.trim()) newErrors.phone = "Phone is required";
    if (!form.propertyType) newErrors.propertyType = "Select property type";
    if (!form.subject.trim()) newErrors.subject = "Subject is required";
    if (!form.message.trim()) newErrors.message = "Message is required";
    if (!form.agree) newErrors.agree = "Please accept terms";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    try {
      const response = await axios.post('http://localhost:5001/contact', {
        name: form.name,
        email: form.email,
        phone: form.phone,
        city: form.city,
        propertyType: form.propertyType,
        budgetMin: form.budgetMin,
        budgetMax: form.budgetMax,
        subject: form.subject,
        message: form.message
      });

      setToast({
        type: "success",
        msg: "Message sent successfully!"
      });

      // Reset form on success
      setForm({
        name: "",
        email: "",
        phone: "",
        city: "",
        propertyType: "",
        budgetMin: "",
        budgetMax: "",
        subject: "",
        message: "",
        agree: false,
      });

    } catch (error) {
      setToast({
        type: "error",
        msg: error.response?.data?.message || "Failed to send message"
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-pink-500 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold">Let's Talk — Contact Us</h1>
          <p className="mt-3 text-white/90">
            Buying, selling, or renting? Drop your details and we'll get back in a flash.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <InfoCard 
              icon={<Phone />}
              title="Call us"
              lines={["+91 98765 43210", "+91 91234 56789"]}
            />
            
            <InfoCard
              icon={<Mail />}
              title="Email"
              lines={["support@propertydekho.in", "sales@propertydekho.in"]}
            />
            
            <InfoCard
              icon={<MapPin />}
              title="Office"
              lines={["501, Palm Corporate Park", "Bandra West, Mumbai 400050"]}
            />
            
            <InfoCard
              icon={<Clock />}
              title="Hours"
              lines={["Mon-Sat: 9:00 AM – 7:00 PM", "Sunday: On Appointment"]}
            />
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-pink-500 to-fuchsia-600 bg-clip-text text-transparent">
              Tell us about your requirement
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  label="Full name"
                  icon={<User />}
                  value={form.name}
                  error={errors.name}
                  onChange={(val) => setField("name", val)}
                />
                <InputField
                  type="email"
                  label="Email"
                  icon={<Mail />}
                  value={form.email}
                  error={errors.email}
                  onChange={(val) => setField("email", val)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  label="Phone"
                  icon={<Phone />}
                  value={form.phone}
                  error={errors.phone}
                  onChange={(val) => setField("phone", val)}
                />
                <InputField
                  label="City"
                  icon={<MapPin />}
                  value={form.city}
                  onChange={(val) => setField("city", val)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <SelectField
                  label="Property Type"
                  icon={<Building2 />}
                  value={form.propertyType}
                  error={errors.propertyType}
                  onChange={(val) => setField("propertyType", val)}
                  options={["", "Apartment", "Villa", "Plot", "Farmhouse", "Office"]}
                />
                <InputField
                  type="number"
                  label="Budget Min (₹)"
                  icon={<IndianRupee />}
                  value={form.budgetMin}
                  onChange={(val) => setField("budgetMin", val)}
                />
                <InputField
                  type="number"
                  label="Budget Max (₹)"
                  icon={<IndianRupee />}
                  value={form.budgetMax}
                  onChange={(val) => setField("budgetMax", val)}
                />
              </div>

              {budgetHint && (
                <p className="text-sm text-gray-500">{budgetHint}</p>
              )}

              <InputField
                label="Subject"
                icon={<MessageSquare />}
                value={form.subject}
                error={errors.subject}
                onChange={(val) => setField("subject", val)}
              />

              <TextareaField
                label="Your message"
                value={form.message}
                error={errors.message}
                onChange={(val) => setField("message", val)}
                placeholder="Tell us what you're looking for..."
              />

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={form.agree}
                  onChange={(e) => setField("agree", e.target.checked)}
                  className="mt-1"
                />
                <label className="text-sm text-gray-600">
                  I agree to be contacted about my enquiry and accept the Terms & Privacy
                </label>
              </div>
              {errors.agree && (
                <p className="text-sm text-red-500">{errors.agree}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="bg-pink-600 text-white px-5 py-3 rounded-xl flex items-center gap-2"
              >
                <Send />
                {submitting ? "Sending..." : "Send message"}
              </button>
            </form>
          </div>
        </div>
      </main>

      {/* Toast Notification */}
      {toast && (
        <div className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 px-4 py-3 rounded-xl ${toast.type === "success" ? "bg-green-500" : "bg-red-500"} text-white`}>
          <div className="flex items-center gap-2">
            {toast.type === "success" ? <CheckCircle2 /> : <AlertCircle />}
            <span>{toast.msg}</span>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper Components
const InfoCard = ({ icon, title, lines }) => (
  <div className="bg-white rounded-xl shadow-md p-5">
    <div className="flex items-center gap-3 mb-2">
      <div className="bg-pink-100 text-pink-600 w-10 h-10 rounded-xl flex items-center justify-center">
        {icon}
      </div>
      <h3 className="font-semibold">{title}</h3>
    </div>
    <ul className="text-sm space-y-1">
      {lines.map((line, i) => (
        <li key={i}>{line}</li>
      ))}
    </ul>
  </div>
);

const InputField = ({ label, icon, value, error, onChange, type = "text" }) => (
  <div>
    <label className="block text-sm font-medium mb-1">
      <span className="flex items-center gap-2">
        {icon}
        {label}
      </span>
    </label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full border rounded-lg px-4 py-2"
    />
    {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
  </div>
);

const SelectField = ({ label, icon, value, options, error, onChange }) => (
  <div>
    <label className="block text-sm font-medium mb-1">
      <span className="flex items-center gap-2">
        {icon}
        {label}
      </span>
    </label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full border rounded-lg px-4 py-2"
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option || "Select"}
        </option>
      ))}
    </select>
    {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
  </div>
);

const TextareaField = ({ label, value, error, onChange, placeholder }) => (
  <div>
    <label className="block text-sm font-medium mb-1">{label}</label>
    <textarea
      rows={4}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full border rounded-lg px-4 py-2"
    />
    {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
  </div>
);

export default Contact;