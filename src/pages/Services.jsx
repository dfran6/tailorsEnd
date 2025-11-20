import { BedDouble as Needle, Shirt, Wrench, Pencil,User2, Scissors} from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: User2,
      title: "Custom Tailoring",
      desc: "Bespoke clothing created specifically for your measurements and style preferences.",
      details: ["Custom suits", "Dresses", "Shirts & blouses", "Formal wear"],
    },
    {
      icon: Scissors,
      title: "Alterations",
      desc: "Professional alterations to ensure your existing clothing fits perfectly.",
      details: ["Hemming", "Waist adjustments", "Sleeve length", "Let out & taking in"],
    },
    {
      icon: Wrench,
      title: "Repairs & Restoration",
      desc: "Expert repairs to extend the life of your favorite garments.",
      details: ["Zipper replacement", "Seam repairs", "Patch work", "Button replacement"],
    },
    {
      icon: Pencil,
      title: "Design Consultation",
      desc: "Work with our designers to bring your vision to life.",
      details: ["Style advice", "Fabric selection", "Design modification", "Personal styling"],
    },
  ]

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-300 to-white py-12 md:py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Services</h1>
          <p className="text-lg text-gray-600">Comprehensive tailoring solutions for every need</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-20 px-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <div
              key={i}
              className="p-8 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200 bg-white"
            >
              <service.icon className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.desc}</p>
              <ul className="space-y-2">
                {service.details.map((detail, j) => (
                  <li key={j} className="text-gray-700 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 md:py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Pricing Guide</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { service: "Material (per yard)", price: "#5000 - 15K" },
              { service: "Custom Native (Senator)", price: "#25000 - 50K" },
              { service: "Custom suit", price: "#40000 - 250k" },
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-lg border border-gray-200 text-center">
                <p className="text-gray-700 font-medium mb-2">{item.service}</p>
                <p className="text-2xl font-bold text-blue-600">{item.price}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-600 mt-8">
            Prices vary based on fabric and complexity. Request a quote for your specific needs.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 px-4">
        <div className="max-w-4xl mx-auto bg-blue-600 text-white rounded-lg p-8 md:p-12 text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to Get Started?</h2>
          <p className="text-lg text-blue-100">Contact us to schedule a consultation with our expert tailors.</p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-all duration-200 font-semibold"
          >
            Book Now
          </a>
        </div>
      </section>
    </div>
  )
}
