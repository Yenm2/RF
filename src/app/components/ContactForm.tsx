import { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    projectType: 'residential'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would submit to a backend
    alert('Thank you! We will contact you soon.');
  };

  return (
    <>
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl text-gray-900 mb-4">Get Your Free Estimate</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Ready to start your project? Contact us today for a free quote.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8">
              <div className="mb-6">
                <label htmlFor="name" className="block text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef4444] focus:border-transparent outline-none"
                  placeholder="John Smith"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="phone" className="block text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef4444] focus:border-transparent outline-none"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="projectType" className="block text-gray-700 mb-2">
                  Project Type
                </label>
                <select
                  id="projectType"
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ef4444] focus:border-transparent outline-none bg-white"
                >
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="tape-bed">Tape & Bed Only</option>
                  <option value="painting">Interior Painting</option>
                  <option value="both">Complete Finish & Paint</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-[#ef4444] hover:bg-[#dc2626] text-white py-4 rounded-lg transition-colors shadow-lg"
              >
                Request Free Estimate
              </button>
            </form>
          </div>

          <div>
            <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
              <h3 className="text-gray-900 mb-6">Contact Information</h3>
              <div className="space-y-6">
                <a href="tel:4694385627" className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#ef4444] rounded-lg flex items-center justify-center group-hover:bg-[#dc2626] transition-colors">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-gray-900 mb-1">Phone</div>
                    <div className="text-xl text-[#991b1b]">(469) 438-5627</div>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#991b1b] rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-gray-900 mb-1">Service Area</div>
                    <div className="text-gray-600">
                      Dallas, Fort Worth, Irving<br />
                      & surrounding DFW areas
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#991b1b] rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-gray-900 mb-1">Email</div>
                    <div className="text-gray-600">info@rojasfinishes.com</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#991b1b] rounded-xl p-8 text-white">
              <h3 className="text-xl mb-4">Business Hours</h3>
              <div className="space-y-2 text-red-100">
                <div className="flex justify-between">
                  <span>Monday - Friday:</span>
                  <span>7:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday:</span>
                  <span>8:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
    </>
  );
}
