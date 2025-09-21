import { Bot, Cpu, BarChart3, Database, Cog, Code2 } from 'lucide-react';

function getServiceId(title: string): string {
  const titleMap: { [key: string]: string } = {
    'Intelligent Chatbots': 'chatbot',
    'Business Automation': 'automation',
    'Machine Learning': 'ml',
    'Data Analytics': 'analytics',
    'Data Collection Tools': 'collection',
    'Custom AI Solutions': 'custom'
  };
  return titleMap[title] || 'custom';
}

export default function Services() {
  const services = [
    {
      icon: <Bot className="w-12 h-12" />,
      title: "Intelligent Chatbots",
      description: "Custom AI-powered conversational agents that understand context, handle complex queries, and integrate seamlessly with your existing systems.",
      features: ["Natural Language Processing", "Multi-platform Integration", "24/7 Customer Support", "Custom Training"]
    },
    {
      icon: <Cog className="w-12 h-12" />,
      title: "Business Automation",
      description: "Streamline operations with intelligent automation solutions that eliminate repetitive tasks and optimize workflows for maximum efficiency.",
      features: ["Process Automation", "Document Processing", "Workflow Optimization", "Integration APIs"]
    },
    {
      icon: <Cpu className="w-12 h-12" />,
      title: "Machine Learning",
      description: "Advanced ML models for predictive analytics, pattern recognition, and intelligent decision-making tailored to your industry needs.",
      features: ["Predictive Analytics", "Pattern Recognition", "Custom Model Training", "Real-time Inference"]
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Data Analytics",
      description: "Comprehensive data analysis using SPSS, Stata, R, and Python to uncover insights and drive data-driven business decisions.",
      features: ["Statistical Analysis", "Data Visualization", "Report Generation", "Predictive Modeling"]
    },
    {
      icon: <Database className="w-12 h-12" />,
      title: "Data Collection Tools",
      description: "Sophisticated data collection and management systems designed to gather, process, and analyze information at scale.",
      features: ["Survey Platforms", "Data Pipeline Design", "Quality Assurance", "Real-time Processing"]
    },
    {
      icon: <Code2 className="w-12 h-12" />,
      title: "Custom AI Solutions",
      description: "Bespoke artificial intelligence solutions crafted specifically for your unique business challenges and requirements.",
      features: ["Custom Development", "API Integration", "Scalable Architecture", "Ongoing Support"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive AI & Data Science
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Service Portfolio
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From intelligent automation to advanced analytics, we deliver enterprise-grade solutions 
            that transform how your business operates and competes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>

              <div className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mr-3"></div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <a 
                  href={`/service?id=${getServiceId(service.title)}`}
                  className="text-blue-600 font-semibold hover:text-purple-600 transition-colors duration-200 group-hover:translate-x-1 transform inline-flex items-center"
                >
                  Learn More
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
