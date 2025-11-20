import { Link } from "react-router-dom"
import { Scissors, Ruler, Sparkles } from "lucide-react"

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-b from-blue-300 to-white flex items-center justify-center px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Perfect Fit, <span className="text-blue-600">Every Time</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Experience the art of precision tailoring. Custom alterations and bespoke designs crafted to celebrate your
            unique style.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              to="/contact"
              className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 font-semibold text-lg hover:shadow-lg"
            >
              Book a Fitting
            </Link>
            <Link
              to="/gallery"
              className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-all duration-200 font-semibold text-lg"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 md:py-20 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Why Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Scissors, title: "Expert Craftsmanship", desc: "Years of experience in precision tailoring" },
            { icon: Ruler, title: "Perfect Measurements", desc: "Detailed fitting process for ideal results" },
            { icon: Sparkles, title: "Premium Quality", desc: "Only the finest materials and techniques" },
          ].map((item, i) => (
            <div
              key={i}
              className="p-8 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200 bg-white"
            >
              <item.icon className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 px-4 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to Transform Your Wardrobe?</h2>
          <p className="text-lg text-blue-100">Schedule a consultation with our expert tailors today.</p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-all duration-200 font-semibold text-lg hover:shadow-lg"
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  )
}
