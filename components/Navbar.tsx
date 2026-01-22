import Link from 'next/link';
import { FaLeaf } from 'react-icons/fa';

export default function Navbar() {
  return (
    <nav className="w-full bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-6 h-16 flex justify-between items-center max-w-6xl">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-emerald-200 shadow-lg">
            <FaLeaf className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 tracking-tight transition-colors duration-300">MediCard</span>
        </Link>

        <div className="flex gap-6 items-center">
          <Link href="/" className="text-sm font-semibold text-gray-600 hover:text-emerald-600 transition-all duration-300 hover:scale-105">
            Home
          </Link>
          <Link href="/admin/submissions" className="flex items-center gap-3 group pl-4 border-l border-gray-200">

            <div className=" rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-500 p-0.5 shadow-lg group-hover:shadow-purple-200 transition-all duration-300 cursor-pointer">
              <div className="w-full h-full px-6 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border-2 border-white/20">
                <span className="text-white font-bold text-lg">Admin</span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
}
