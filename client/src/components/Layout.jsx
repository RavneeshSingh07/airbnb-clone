import { Outlet, Link, useSearchParams } from "react-router-dom";
import Navbar from "./Navbar";

const FOOTER_SECTIONS = [
  {
    title: "Support",
    links: [
      { label: "Help Center", to: "/help" },
      { label: "AirCover", to: "/aircover" },
      { label: "Anti-discrimination", to: "/anti-discrimination" },
      { label: "Disability support", to: "/disability-support" },
      { label: "Cancellation options", to: "/cancellation-options" },
    ],
  },
  {
    title: "Hosting",
    links: [
      { label: "Airbnb your home", to: "/host" },
      { label: "AirCover for Hosts", to: "/host/aircover" },
      { label: "Hosting resources", to: "/hosting-resources" },
      { label: "Community forum", to: "/community" },
      { label: "Hosting responsibly", to: "/hosting-responsibly" },
    ],
  },
  {
    title: "Airbnb",
    links: [
      { label: "Newsroom", to: "/newsroom" },
      { label: "New features", to: "/features" },
      { label: "Careers", to: "/careers" },
      { label: "Investors", to: "/investors" },
      { label: "Gift cards", to: "/gift-cards" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Terms of Service", to: "/terms" },
      { label: "Cookie Policy", to: "/cookies" },
    ],
  },
];

export default function Layout() {
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "homes";

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 py-4 px-4 md:px-12 max-w-[1440px] mx-auto w-full">
        <Outlet context={{ activeTab }} />
      </main>

      <footer className="border-t border-gray-200 bg-gray-50">
        {/* Main grid */}
        <div className="max-w-6xl mx-auto px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h4 className="font-bold mb-4 text-xs uppercase tracking-widest text-gray-400">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-gray-600 hover:text-gray-900 hover:underline transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-200">
          <div className="max-w-6xl mx-auto px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            
            {/* Left */}
            <div className="flex flex-wrap items-center gap-1">
              <span>© 2026 Airbnb Clone, Inc.</span>
              <span className="mx-1">·</span>
              <Link to="/privacy" className="hover:underline hover:text-gray-900 transition-colors">Privacy</Link>
              <span className="mx-1">·</span>
              <Link to="/terms" className="hover:underline hover:text-gray-900 transition-colors">Terms</Link>
              <span className="mx-1">·</span>
              <Link to="/cookies" className="hover:underline hover:text-gray-900 transition-colors">Sitemap</Link>
            </div>

            {/* Right */}
            <div className="flex items-center gap-6 font-semibold text-gray-700">
              <button className="hover:underline transition-colors">
                INDIA
              </button>
              <button className="hover:underline transition-colors">
                ₹ INR
              </button>

              {/* Social Icons */}
              <div className="flex items-center gap-5 ml-4 text-gray-700">
                
                {/* Facebook */}
                <a 
                  href="https://www.facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 hover:scale-110 transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 12a10 10 0 1 0-11.5 9.95v-7.05H8v-2.9h2.5V9.5c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.75-1.6 1.5v1.8H17l-.4 2.9h-2.7v7.05A10 10 0 0 0 22 12z"/>
                  </svg>
                </a>

                {/* X */}
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-black hover:scale-110 transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2H21l-6.51 7.44L22.5 22h-6.828l-5.356-6.99L3.9 22H1l6.96-7.96L1.5 2h6.828l4.86 6.35L18.244 2zm-2.396 18h1.89L7.41 4H5.38l10.468 16z"/>
                  </svg>
                </a>

                {/* Instagram */}
                <a 
                  href="https://www.instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-pink-500 hover:scale-110 transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm5 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm6.5-.25a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>
                  </svg>
                </a>

              </div>
            </div>

          </div>
        </div>
      </footer>
    </div>
  );
}