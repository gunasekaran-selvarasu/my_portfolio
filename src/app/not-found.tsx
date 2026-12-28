import Link from 'next/link';
import { Home } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header activeSection="" />

      <main className="flex flex-1 items-center justify-center px-6 pt-32 pb-24 text-center">
        <div className="mx-auto max-w-md space-y-6">
          <p className="text-gradient text-8xl font-black">404</p>

          <div className="space-y-2">
            <h1 className="text-3xl font-black text-ink">Page Not Found</h1>
            <p className="text-ink-soft">This page does not exist or has moved.</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link href="/" className="btn btn-primary">
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Back Home</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
