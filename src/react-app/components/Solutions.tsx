import { Building2, ShoppingCart, HeartHandshake, Briefcase, TrendingUp, Shield } from 'lucide-react';

export default function Solutions() {
  const solutions = [
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Enterprise Automation",
      description: "Transform large-scale operations with AI-driven process automation and intelligent workflow management.",
      stats: "40% efficiency increase",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop"
    },
    {
      icon: <ShoppingCart className="w-8 h-8" />,
      title: "E-commerce Intelligence",
      description: "Boost sales with personalized recommendations, dynamic pricing, and predictive inventory management.",
      stats: "25% revenue growth",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
    },
    {
      icon: <HeartHandshake className="w-8 h-8" />,
      title: "Healthcare Analytics",
      description: "Improve patient outcomes with predictive analytics, treatment optimization, and medical data insights.",
      stats: "30% better outcomes",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop"
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Financial Services",
      description: "Enhance risk assessment, fraud detection, and algorithmic trading with advanced ML models.",
      stats: "50% risk reduction",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Marketing Optimization",
      description: "Maximize ROI with AI-powered customer segmentation, campaign optimization, and attribution modeling.",
      stats: "60% ROI improvement",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Cybersecurity AI",
      description: "Protect your assets with intelligent threat detection, anomaly analysis, and automated response systems.",
      stats: "95% threat detection",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop"
    }
  ];

  return (
    <section id="solutions" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Industry-Specific
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Solutions
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We understand that every industry has unique challenges. Our tailored AI solutions 
            are designed to address specific needs and deliver measurable business impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={solution.image} 
                  alt={solution.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg mb-2">
                    {solution.icon}
                  </div>
                  <div className="text-sm font-semibold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                    {solution.stats}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {solution.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {solution.description}
                </p>
                <a 
                  href="#contact" 
                  className="text-blue-600 font-semibold hover:text-purple-600 transition-colors duration-200 group-hover:translate-x-1 transform inline-flex items-center"
                >
                  Explore Solution
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Don't see your industry? We've got you covered.
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Our AI experts work across diverse sectors. Contact us to discuss how we can create 
              a custom solution tailored to your specific industry and business needs.
            </p>
            <a 
              href="#contact"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 transform hover:scale-105 inline-block"
            >
              Discuss Your Project
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
