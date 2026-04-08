import Link from "next/link";

export default function Nav() {
  return (
    <nav className="bg-[#1e3a5f] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Quotick<span className="text-orange-500">.</span>
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/demo" className="opacity-80 hover:opacity-100 transition-opacity">
            Demo
          </Link>
          <Link href="/pricing" className="opacity-80 hover:opacity-100 transition-opacity">
            Pricing
          </Link>
          <Link
            href="/demo/new"
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors font-semibold"
          >
            Start Free
          </Link>
        </div>
      </div>
    </nav>
  );
}
