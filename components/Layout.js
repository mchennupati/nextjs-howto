import Navigation from './Navigation';
import Head from 'next/head';
import Link from 'next/link';

export default function Layout({ children, title = 'Munich Educational Psychology' }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content="Munich Educational Psychology - Professional psychological services" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen flex flex-col">
        <Navigation />

        <main className="flex-grow">
          {children}
        </main>

        <footer className="bg-gray-800 text-white">
          <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Munich Educational Psychology</h3>
                <p className="text-gray-300">
                  Providing professional psychological services to support educational development and well-being.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  <li><Link href="/about"><a className="text-gray-300 hover:text-white">About Us</a></Link></li>
                  <li><Link href="/services"><a className="text-gray-300 hover:text-white">Services</a></Link></li>
                  <li><Link href="/resources"><a className="text-gray-300 hover:text-white">Resources</a></Link></li>
                  <li><Link href="/contact"><a className="text-gray-300 hover:text-white">Contact</a></Link></li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
                <p className="text-gray-300">
                  Email: info@municheducationalpsychology.com<br />
                  Phone: Contact us for more information
                </p>
              </div>
            </div>
            <div className="mt-8 border-t border-gray-700 pt-8 text-center">
              <p className="text-gray-300">
                &copy; {new Date().getFullYear()} Munich Educational Psychology. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
