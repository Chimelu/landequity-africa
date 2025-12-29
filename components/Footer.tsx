import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-primary-green text-white py-12 mt-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="mb-4">
              <Image
                src="/logo.jpeg"
                alt="LandEquity Africa Logo"
                width={150}
                height={50}
                className="h-12 w-auto object-contain"
                unoptimized
              />
            </div>
            <p className="text-gray-300">
              Your trusted land investment partner for prime properties across Nigeria.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-primary-green-light transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/buy" className="text-gray-300 hover:text-primary-green-light transition-colors">
                  Buy Land
                </Link>
              </li>
              <li>
                <Link href="/sell" className="text-gray-300 hover:text-primary-green-light transition-colors">
                  Sell Land
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-primary-green-light transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Contact</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Email: info@landequityafrica.com</li>
              <li>Phone: 09069434450</li>
              <li>Address: Suite No C02 City Plaza Kabuga Kano</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-green-dark mt-8 pt-8 text-center text-gray-300">
          <p suppressHydrationWarning>&copy; {new Date().getFullYear()} LandEquity Africa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

