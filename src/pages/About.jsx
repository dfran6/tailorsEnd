import { CheckCircle } from "lucide-react";

export default function About() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-300 to-white py-12 md:py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Our Craft
          </h1>
          <p className="text-lg text-gray-600">
            Dedicated to creating perfectly tailored pieces since 2005
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-20 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Story
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Founded with a passion for precision and attention to detail,
              Tailored Elegance has been serving our community for nearly two
              decades. What started as a small boutique tailoring shop has grown
              into a trusted destination for custom alterations and bespoke
              designs.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              We believe that well fitted clothing is more than just
              fashion, it's a reflection of confidence and self expression. Every
              stitch we make is a testament to our commitment to excellence.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our master tailors combine traditional techniques with modern
              design sensibilities to create pieces that are timeless and
              elegant.
            </p>
          </div>
          <div className="bg-blue-100 rounded-lg h-96 flex items-center justify-center">
            <img
              src="/professional-tailor-measuring-client.jpg"
              alt="Master tailor at work"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Quality",
                desc: "Excellence in every detail, no compromises",
              },
              {
                title: "Integrity",
                desc: "Honest pricing and transparent communication",
              },
              {
                title: "Innovation",
                desc: "Modern techniques with timeless tradition",
              },
            ].map((value, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-lg border border-gray-200"
              >
                <CheckCircle className="w-10 h-10 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-20 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
          Meet Our Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Francis Awulor",
              role: "Master Tailor & Founder",
              exp: "25+ years",
              image: "/d.jpg",
            },
            {
              name: "James Chen",
              role: "Lead Designer",
              exp: "18 years",
              image: "/d5.jpg",
            },
            {
              name: "James Laurent",
              role: "Head Alterations",
              exp: "20 years",
              image: "/d2.jpg",
            },
          ].map((member, i) => (
            <div key={i} className="text-center">
              <div className="w-full h-64 bg-gray-200 rounded-lg mb-4 overflow-hidden">
                <img
                  src={`${member.image}?height=300&width=300&query=professional portrait of ${member.name}`}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                {member.name}
              </h3>
              <p className="text-blue-600 font-medium mb-1">{member.role}</p>
              <p className="text-gray-600 text-sm">{member.exp} experience</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
