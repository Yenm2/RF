export function Footer() {
  return (
    <footer className="bg-[#991b1b] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl mb-4">Rojas Finishes</h3>
            <p className="text-red-100">
              Professional drywall finishing and interior painting in the Dallas-Fort Worth area.
            </p>
          </div>

          <div>
            <h4 className="text-lg mb-4">Services</h4>
            <ul className="space-y-2 text-red-100">
              <li>Tape & Bed Finishing</li>
              <li>Interior Painting</li>
              <li>Commercial Drywall</li>
              <li>Texture Matching</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg mb-4">Service Areas</h4>
            <ul className="space-y-2 text-red-100">
              <li>Dallas, TX</li>
              <li>Fort Worth, TX</li>
              <li>Irving, TX</li>
              <li>DFW Metroplex</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-red-100">
          <p>&copy; {new Date().getFullYear()} Rojas Finishes. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
