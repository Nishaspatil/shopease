import { useState } from 'react';
import { Globe, Instagram, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { PageRoute, ProductCategory, SupportTopic } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute, options?: { category?: ProductCategory | 'All'; offersOnly?: boolean }) => void;
  onOpenSupport: (topic: SupportTopic) => void;
  onNotify: (message: string) => void;
}

export function Footer({ onNavigate, onOpenSupport, onNotify }: FooterProps) {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      onNotify('Please enter a valid email address.');
      return;
    }
    setEmail('');
    onNotify('Subscribed to ShopEase updates. Use WELCOME10 at checkout.');
  };

  const handleSocialClick = (platform: string) => {
    onNotify(`Follow @shopease on ${platform} for seasonal drops.`);
  };

  return (
    <footer className="mt-20 border-t border-neutral-200 bg-[#f8f9fb]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* About Us */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-xl font-bold tracking-tight text-neutral-900"
            >
              Shop<span className="text-blue-700">Ease</span>
            </button>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-600">
              Curated everyday objects for calm living. We focus on dependable design, honest
              materials, and thoughtful service from checkout to doorstep.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleSocialClick('Instagram')}
                aria-label="ShopEase on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-neutral-900 hover:text-neutral-900"
              >
                <Instagram className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleSocialClick('X')}
                aria-label="ShopEase social feed"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-neutral-900 hover:text-neutral-900"
              >
                <Share2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleSocialClick('Journal')}
                aria-label="ShopEase website"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-neutral-900 hover:text-neutral-900"
              >
                <Globe className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-neutral-900">Shop</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { category: 'All', offersOnly: false })}
                  className="hover:text-neutral-900 transition-colors"
                >
                  All Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { category: 'Audio & Tech', offersOnly: false })}
                  className="hover:text-neutral-900 transition-colors"
                >
                  Audio & Tech
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { category: 'Home & Living', offersOnly: false })}
                  className="hover:text-neutral-900 transition-colors"
                >
                  Home & Living
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { category: 'Fashion & Bags', offersOnly: false })}
                  className="hover:text-neutral-900 transition-colors"
                >
                  Fashion & Bags
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { category: 'All', offersOnly: true })}
                  className="hover:text-blue-700 transition-colors"
                >
                  Special Offers
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-neutral-900">Customer Support</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSupport('about')}
                  className="hover:text-neutral-900 transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSupport('shipping')}
                  className="hover:text-neutral-900 transition-colors"
                >
                  Shipping & Delivery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSupport('returns')}
                  className="hover:text-neutral-900 transition-colors"
                >
                  Returns & Warranty
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSupport('faq')}
                  className="hover:text-neutral-900 transition-colors"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSupport('privacy')}
                  className="hover:text-neutral-900 transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-semibold text-neutral-900">Contact & Updates</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-neutral-400 shrink-0" />
                <button
                  type="button"
                  onClick={() => onOpenSupport('contact')}
                  className="hover:text-neutral-900 transition-colors"
                >
                  support@shopease.example
                </button>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-neutral-400 shrink-0" />
                <span className="tabular-nums">+1 (800) 555-0194</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-neutral-400 shrink-0" />
                <span>410 Mercer Ave, Portland, OR</span>
              </li>
            </ul>

            <form onSubmit={handleSubscribe} className="mt-5 flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email for 10% off code"
                aria-label="Email address for newsletter"
                className="h-10 min-w-0 flex-1 rounded-md border border-neutral-200 bg-white px-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
              />
              <button
                type="submit"
                className="h-10 whitespace-nowrap shrink-0 rounded-md bg-neutral-900 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ShopEase. All rights reserved.</p>
          <p>Demo storefront · Cart & orders saved locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
