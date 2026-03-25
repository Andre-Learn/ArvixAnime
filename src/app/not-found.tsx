import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center px-4">
      <div className="text-center">
        <div className="font-display text-8xl font-black text-accent-red/30 mb-4">404</div>
        <h1 className="font-display text-2xl font-bold text-white mb-2">Page Not Found</h1>
        <p className="text-text-muted mb-6">The page you're looking for doesn't exist.</p>
        <Link href="/" className="bg-accent-red hover:bg-accent-redDark text-white font-bold px-6 py-2.5 rounded-lg transition-all inline-block">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
