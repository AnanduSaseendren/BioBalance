import React from "react";

export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-300 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-lg font-semibold text-white">BioBalance</h3>
            <p className="mt-3 text-sm">
              Your personalized health & wellness companion for a smarter,
              healthier lifestyle.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Home</a></li>
              <li><a href="#" className="hover:text-white">Community</a></li>
              <li><a href="#" className="hover:text-white">Specialties</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Resources</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Blog</a></li>
              <li><a href="#" className="hover:text-white">FAQs</a></li>
              <li><a href="#" className="hover:text-white">Support</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Stay Connected</h3>
            <p className="mt-3 text-sm">Subscribe for wellness tips & updates.</p>
            <form className="mt-4 flex">
              <input
                type="email"
                placeholder="Your email"
                className="w-full rounded-l-lg px-3 py-2 text-zinc-900"
              />
              <button
                type="submit"
                className="rounded-r-lg bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className="mt-8 border-t border-zinc-700 pt-6 text-center text-sm text-zinc-500">
          © {new Date().getFullYear()} BioBalance. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
