import Link from "next/link";
import { FiFacebook, FiInstagram, FiTwitter } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="border-t bg-white text-sm">
      <div className="mx-auto max-w-7xl px-6 py-10 md:px-16 lg:px-24 xl:px-32">
        
        {/* Top Row — Logo + Nav + Social */}
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Logo & Description */}
          <div>
            <Link href="/" className="text-xl font-bold tracking-tight">
              Next<span className="text-primary">Order</span>
            </Link>
            <p className="mt-2 text-muted-foreground">
              Delicious food from your favorite restaurants, delivered straight to your door.
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex gap-6 text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition">
              Home
            </Link>
            <Link href="/restaurants" className="hover:text-foreground transition">
              Restaurants
            </Link>
            <Link href="/menu" className="hover:text-foreground transition">
              Menu
            </Link>
            <Link href="/contact" className="hover:text-foreground transition">
              Contact
            </Link>
          </nav>

          {/* Social Icons */}
          <div className="flex gap-3">
            <Link
              href="#"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground transition"
            >
              <FiFacebook size={16} />
            </Link>
            <Link
              href="#"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground transition"
            >
              <FiInstagram size={16} />
            </Link>
            <Link
              href="#"
              aria-label="Twitter"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground transition"
            >
              <FiTwitter size={16} />
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-border" />

        {/* Multi-column Links — YouTube Style */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* About */}
          <div>
            <h3 className="mb-3 font-semibold">About</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/about" className="hover:text-foreground transition">About Us</Link></li>
              <li><Link href="/careers" className="hover:text-foreground transition">Careers</Link></li>
              <li><Link href="/press" className="hover:text-foreground transition">Press</Link></li>
              <li><Link href="/blog" className="hover:text-foreground transition">Blog</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-3 font-semibold">Support</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/help" className="hover:text-foreground transition">Help Center</Link></li>
              <li><Link href="/safety" className="hover:text-foreground transition">Safety Center</Link></li>
              <li><Link href="/community" className="hover:text-foreground transition">Community Guidelines</Link></li>
              <li><Link href="/contact" className="hover:text-foreground transition">Contact Us</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-3 font-semibold">Legal</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/terms" className="hover:text-foreground transition">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-foreground transition">Privacy Policy</Link></li>
              <li><Link href="/cookies" className="hover:text-foreground transition">Cookie Policy</Link></li>
              <li><Link href="/copyright" className="hover:text-foreground transition">Copyright</Link></li>
            </ul>
          </div>

          {/* Partners */}
          <div>
            <h3 className="mb-3 font-semibold">Partners</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/advertisers" className="hover:text-foreground transition">Advertisers</Link></li>
              <li><Link href="/developers" className="hover:text-foreground transition">Developers</Link></li>
              <li><Link href="/restaurants" className="hover:text-foreground transition">Restaurants</Link></li>
              <li><Link href="/gift-cards" className="hover:text-foreground transition">Gift Cards</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 md:flex-row">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} NextOrder. All rights reserved.
          </p>
          <div className="flex gap-3 text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition">
              <FiFacebook size={16} />
            </Link>
            <Link href="#" className="hover:text-foreground transition">
              <FiInstagram size={16} />
            </Link>
            <Link href="#" className="hover:text-foreground transition">
              <FiTwitter size={16} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}