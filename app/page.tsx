import StateSelector from '@/components/StateSelector';
import { getStates } from '@/services/data';
import { FaUserMd, FaShieldAlt, FaBolt, FaCheckCircle } from 'react-icons/fa';

export default function Home() {
  const states = getStates();

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">

      {/* Hero Section */}
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 bg-gradient-to-br from-indigo-900 via-purple-900 to-emerald-900">

        {/* Background Elements Handler */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500 rounded-full blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>
        </div>

        <div className="container mx-auto max-w-5xl relative z-30 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-emerald-300 text-sm font-medium mb-8 border border-white/10 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Trusted by 50,000+ Patients
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Get Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Medical Card</span><br />
            Approved Today
          </h1>

          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Fast, secure, and fully legal. We connect you with licensed physicians in your state for a quick approval process.
          </p>

          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl shadow-emerald-900/50 relative">
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <StateSelector states={states} />
            </div>
          </div>

          <div className="mt-12 flex items-center justify-center gap-6 text-sm font-medium text-gray-400">
            <div className="flex items-center gap-2">
              <FaCheckCircle className="text-emerald-500" /> No Appointment Needed
            </div>
            <div className="flex items-center gap-2">
              <FaCheckCircle className="text-emerald-500" /> 100% Money Back Guarantee
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-white relative z-20 -mt-10 rounded-t-[3rem]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose MediCard?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We simplify the process of getting your medical card with a focus on speed, privacy, and compliance.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 group hover:border-emerald-200">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <FaUserMd />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Licensed Physicians</h3>
              <p className="text-gray-600 leading-relaxed">
                Connect directly with state-certified doctors who understand the benefits of medical treatment.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 group hover:border-blue-200">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <FaBolt />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Instant Approval</h3>
              <p className="text-gray-600 leading-relaxed">
                Get your recommendation letter immediately after approval. No long waiting periods.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 group hover:border-purple-200">
              <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <FaShieldAlt />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">100% Private</h3>
              <p className="text-gray-600 leading-relaxed">
                Your medical records are HIPAA compliant and completely confidential. We value your privacy.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
