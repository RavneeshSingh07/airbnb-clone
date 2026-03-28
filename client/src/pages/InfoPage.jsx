import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const PAGE_CONTENT = {
  "/help": {
    title: "Help Center",
    description: "We're here to help you with anything and everything on Airbnb.",
    sections: [
      { heading: "Getting started", body: "Learn the basics of Airbnb — how to book, how to pay, and how to prepare for your trip." },
      { heading: "Your account", body: "Manage your profile, set up payment methods, and review your notification settings." },
      { heading: "Safety & accessibility", body: "Stay safe during your Airbnb trip. Get information on accessibility features available through our platform." },
    ],
  },
  "/aircover": {
    title: "AirCover",
    description: "Top-to-bottom protection for guests and hosts — included for free.",
    sections: [
      { heading: "Guest protection", body: "If your Host cancels, we'll find you a similar or better home. If you can't check in, your Host doesn't meet expectations, or you have another issue, we'll help." },
      { heading: "Host protection", body: "Damage protection covers your home and belongings. Liability insurance gives you $1M+ in coverage." },
    ],
  },
  "/anti-discrimination": {
    title: "Combating Discrimination",
    description: "Airbnb is dedicated to creating a world where people can belong anywhere.",
    sections: [
      { heading: "Our commitment", body: "We require all members of our community to comply with our nondiscrimination policy and we give guests and Hosts the tools they need to do so." },
      { heading: "Project Lighthouse", body: "A long-term effort to detect, study, and combat bias and discrimination on our platform." },
    ],
  },
  "/disability-support": {
    title: "Disability Support",
    description: "Airbnb is committed to making travel accessible to everyone.",
    sections: [
      { heading: "Accessibility features", body: "Find listings with step-free access, wide doorways, accessible bathrooms, and more." },
      { heading: "Specialized support", body: "Our dedicated Accessibility team is here to help you with accessibility-specific needs." },
    ],
  },
  "/cancellation-options": {
    title: "Cancellation Options",
    description: "Understanding your cancellation and refund options.",
    sections: [
      { heading: "Flexible", body: "Full refund 1 day prior to arrival." },
      { heading: "Moderate", body: "Full refund 5 days prior to arrival." },
      { heading: "Strict", body: "50% refund up until 1 week prior to arrival." },
    ],
  },
  "/host": {
    title: "Airbnb Your Home",
    description: "Join millions of hosts earning extra income on Airbnb.",
    sections: [
      { heading: "How hosting works", body: "Create your listing, set your own schedule and prices, and start welcoming guests." },
      { heading: "Earnings estimator", body: "Find out how much you could earn as an Airbnb Host based on your location and home type." },
    ],
  },
  "/host/aircover": {
    title: "AirCover for Hosts",
    description: "$3M damage protection and $1M liability insurance — included for free every time you host.",
    sections: [
      { heading: "Damage protection", body: "Up to $3M of damage protection for your home and belongings." },
      { heading: "Liability insurance", body: "Up to $1M of liability insurance covering you if a guest gets hurt or causes damage." },
    ],
  },
  "/hosting-resources": {
    title: "Hosting Resources",
    description: "Resources to help you become a great host.",
    sections: [
      { heading: "Resource center", body: "Articles, guides, and tips from experienced hosts around the world." },
      { heading: "Community guides", body: "Learn from the best — top-rated Superhost advice and community wisdom." },
    ],
  },
  "/community": {
    title: "Community Forum",
    description: "Connect with other hosts and guests in the Airbnb community.",
    sections: [
      { heading: "Join the conversation", body: "Ask questions, share experiences, and learn from millions of community members." },
      { heading: "Host community", body: "A dedicated space for hosts to discuss listing tips, policies, and hosting best practices." },
    ],
  },
  "/hosting-responsibly": {
    title: "Hosting Responsibly",
    description: "Hosting on Airbnb comes with responsibilities to your home, community, and neighborhood.",
    sections: [
      { heading: "Your local obligations", body: "As a host, you should understand the laws and regulations in your area." },
      { heading: "Community standards", body: "Tips on being a considerate host and maintaining good relations with neighbors." },
    ],
  },
  "/newsroom": {
    title: "Newsroom",
    description: "The latest Airbnb announcements, press releases, and updates.",
    sections: [
      { heading: "Latest news", body: "Airbnb continues to grow the community of travelers and hosts around the world." },
      { heading: "Press releases", body: "Find official Airbnb press releases for journalists and media outlets." },
    ],
  },
  "/features": {
    title: "New Features",
    description: "Discover what's new and improved on Airbnb.",
    sections: [
      { heading: "2026 updates", body: "Upgraded search, improved host tools, and a reimagined booking experience." },
      { heading: "Coming soon", body: "AI-powered recommendations and advanced trip planning tools." },
    ],
  },
  "/careers": {
    title: "Careers",
    description: "Join us in creating a world where anyone can belong anywhere.",
    sections: [
      { heading: "Open roles", body: "Engineering, design, marketing, and more — find your place at Airbnb." },
      { heading: "Life at Airbnb", body: "We foster belonging through diversity, equity, and inclusion." },
    ],
  },
  "/investors": {
    title: "Investors",
    description: "Investor relations and company financial information.",
    sections: [
      { heading: "Financial results", body: "Quarterly and annual financial results for Airbnb, Inc." },
      { heading: "Shareholder information", body: "Proxy statements, SEC filings, and corporate governance documents." },
    ],
  },
  "/gift-cards": {
    title: "Gift Cards",
    description: "Give the gift of travel with an Airbnb gift card.",
    sections: [
      { heading: "Purchase a gift card", body: "Choose any amount, personalize your message, and send it instantly by email." },
      { heading: "Redeem a gift card", body: "Add a gift card to your account and use the balance on your next trip." },
    ],
  },
  "/privacy": {
    title: "Privacy Policy",
    description: "How Airbnb collects, uses, and shares your personal information.",
    sections: [
      { heading: "What we collect", body: "We collect information you provide (name, email, payment), usage data, and location information." },
      { heading: "How we use it", body: "To provide, improve, and personalize the Airbnb platform and communicate with you." },
      { heading: "Your rights", body: "You can access, correct, or delete your personal data at any time from your account settings." },
    ],
  },
  "/terms": {
    title: "Terms of Service",
    description: "The rules and guidelines that govern your use of Airbnb.",
    sections: [
      { heading: "Your agreement", body: "By using Airbnb, you agree to these terms. Please read them carefully." },
      { heading: "Bookings and payments", body: "Payment is collected by Airbnb when you book. Refunds are governed by the host's cancellation policy." },
      { heading: "Content policies", body: "You are responsible for the content you post. Don't post anything illegal or harmful." },
    ],
  },
  "/cookies": {
    title: "Cookie Policy",
    description: "How Airbnb uses cookies and similar tracking technologies.",
    sections: [
      { heading: "What are cookies?", body: "Cookies are small data files stored on your device when you visit a website." },
      { heading: "How we use them", body: "To keep you logged in, remember your preferences, and analyze how our site is used." },
      { heading: "Your choices", body: "You can control cookie settings in your browser. Note that disabling cookies may affect functionality." },
    ],
  },
};

export default function InfoPage({ path }) {
  const content = PAGE_CONTENT[path];

  if (!content) {
    return (
      <div className="max-w-3xl mx-auto py-16 px-4 text-center">
        <div className="text-6xl mb-6">🏕️</div>
        <h1 className="text-3xl font-bold mb-4">Page not found</h1>
        <p className="text-gray-500 mb-8">The page you are looking for doesn't exist.</p>
        <Link to="/" className="bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-dark transition-colors">
          Go home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:underline hover:text-gray-900 transition-colors">Home</Link>
        <ChevronRight size={14} />
        <span className="text-gray-900 font-medium">{content.title}</span>
      </nav>

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{content.title}</h1>
        <p className="text-lg text-gray-500 leading-relaxed">{content.description}</p>
      </div>

      <div className="h-[1px] bg-gray-200 mb-10" />

      {/* Sections */}
      <div className="space-y-8">
        {content.sections.map((s, i) => (
          <div key={i} className="bg-gray-50 rounded-2xl p-6 hover:bg-gray-100 transition-colors">
            <h2 className="text-xl font-semibold text-gray-900 mb-3">{s.heading}</h2>
            <p className="text-gray-600 leading-relaxed">{s.body}</p>
          </div>
        ))}
      </div>

      {/* Footer CTA */}
      <div className="mt-12 pt-10 border-t border-gray-200 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <Link
          to="/"
          className="bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-dark transition-colors text-sm"
        >
          ← Back to home
        </Link>
        <span className="text-gray-400 text-sm">© 2026 Airbnb Clone, Inc.</span>
      </div>
    </div>
  );
}
