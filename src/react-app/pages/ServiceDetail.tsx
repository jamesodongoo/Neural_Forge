import { useSearchParams, Link } from 'react-router';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import { Bot, Cpu, BarChart3, Database, Cog, Code2, ArrowLeft, CheckCircle } from 'lucide-react';

export default function ServiceDetail() {
  const [searchParams] = useSearchParams();
  const serviceId = searchParams.get('id') || 'chatbot';

  const services = {
    chatbot: {
      icon: <Bot className="w-12 h-12" />,
      title: "Intelligent Chatbots",
      subtitle: "Advanced AI-Powered Conversational Agents",
      description: "Transform your customer service and engagement with our state-of-the-art chatbot solutions. Our AI-powered conversational agents understand context, handle complex queries, and provide personalized responses that feel natural and helpful.",
      image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&h=400&fit=crop",
      features: [
        "Natural Language Processing with GPT-4 integration",
        "Multi-platform deployment (Web, Mobile, WhatsApp, Slack)",
        "24/7 automated customer support",
        "Custom training on your business data",
        "Seamless human handoff capabilities",
        "Analytics and performance tracking",
        "Multi-language support",
        "Integration with CRM and helpdesk systems"
      ],
      benefits: [
        "Reduce support costs by up to 60%",
        "Handle unlimited simultaneous conversations",
        "Improve response times from hours to seconds",
        "Increase customer satisfaction scores",
        "Scale support without hiring more staff"
      ],
      process: [
        { step: 1, title: "Discovery", description: "We analyze your current support processes and customer interaction patterns" },
        { step: 2, title: "Design", description: "Create conversation flows and train AI models on your specific use cases" },
        { step: 3, title: "Development", description: "Build and integrate the chatbot with your existing systems" },
        { step: 4, title: "Testing", description: "Comprehensive testing with real scenarios and user feedback" },
        { step: 5, title: "Deployment", description: "Launch across your chosen platforms with monitoring and support" }
      ],
      pricing: {
        starter: { price: "$2,500", features: ["Basic chatbot", "Web integration", "Email support", "3 months support"] },
        professional: { price: "$7,500", features: ["Advanced AI model", "Multi-platform", "Custom training", "6 months support", "Analytics dashboard"] },
        enterprise: { price: "Custom", features: ["Fully customized solution", "Unlimited integrations", "Dedicated support", "SLA guarantee", "Advanced analytics"] }
      }
    },
    automation: {
      icon: <Cog className="w-12 h-12" />,
      title: "Business Automation",
      subtitle: "Intelligent Process Automation Solutions",
      description: "Streamline your operations and eliminate repetitive tasks with our comprehensive automation solutions. From document processing to workflow optimization, we help businesses achieve unprecedented efficiency.",
      image: "https://images.unsplash.com/photo-1518186233392-c232efbf2373?w=800&h=400&fit=crop",
      features: [
        "Robotic Process Automation (RPA)",
        "Document processing and OCR",
        "Workflow automation and optimization",
        "API integration and data synchronization",
        "Email and notification automation",
        "Report generation and distribution",
        "Quality assurance and error handling",
        "Custom business rule engines"
      ],
      benefits: [
        "Reduce manual work by up to 80%",
        "Eliminate human errors in repetitive tasks",
        "Achieve 24/7 processing capabilities",
        "Free up staff for strategic work",
        "Improve compliance and audit trails"
      ],
      process: [
        { step: 1, title: "Process Audit", description: "Analyze current workflows to identify automation opportunities" },
        { step: 2, title: "Solution Design", description: "Design automation workflows and integration architecture" },
        { step: 3, title: "Development", description: "Build custom automation tools and integrations" },
        { step: 4, title: "Testing", description: "Comprehensive testing with your actual data and processes" },
        { step: 5, title: "Deployment", description: "Gradual rollout with training and ongoing optimization" }
      ],
      pricing: {
        starter: { price: "$5,000", features: ["Basic automation", "2 processes", "Email support", "3 months support"] },
        professional: { price: "$15,000", features: ["Advanced automation", "5 processes", "Custom integrations", "6 months support", "Performance monitoring"] },
        enterprise: { price: "Custom", features: ["Unlimited automation", "Custom development", "24/7 support", "SLA guarantee", "Advanced reporting"] }
      }
    },
    ml: {
      icon: <Cpu className="w-12 h-12" />,
      title: "Machine Learning",
      subtitle: "Advanced Predictive Analytics & AI Models",
      description: "Harness the power of machine learning to predict trends, optimize operations, and make data-driven decisions. Our custom ML solutions are tailored to your specific industry and business challenges.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
      features: [
        "Predictive analytics and forecasting",
        "Pattern recognition and anomaly detection",
        "Computer vision and image processing",
        "Natural language processing",
        "Recommendation engines",
        "Custom model training and optimization",
        "Real-time inference and scoring",
        "Model monitoring and maintenance"
      ],
      benefits: [
        "Make accurate predictions about future trends",
        "Automate complex decision-making processes",
        "Identify opportunities and risks early",
        "Optimize resource allocation and planning",
        "Gain competitive advantage through AI insights"
      ],
      process: [
        { step: 1, title: "Data Assessment", description: "Evaluate your data quality and identify ML opportunities" },
        { step: 2, title: "Model Design", description: "Design appropriate ML models for your specific use cases" },
        { step: 3, title: "Training", description: "Train and validate models using your historical data" },
        { step: 4, title: "Integration", description: "Deploy models into your production environment" },
        { step: 5, title: "Optimization", description: "Continuous monitoring and model improvement" }
      ],
      pricing: {
        starter: { price: "$10,000", features: ["Basic ML model", "Data analysis", "Email support", "3 months support"] },
        professional: { price: "$25,000", features: ["Advanced ML models", "Custom features", "API integration", "6 months support", "Performance monitoring"] },
        enterprise: { price: "Custom", features: ["Multiple ML models", "Real-time processing", "24/7 support", "SLA guarantee", "Advanced analytics"] }
      }
    },
    analytics: {
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Data Analytics",
      subtitle: "Comprehensive Statistical Analysis & Business Intelligence",
      description: "Turn your data into actionable insights with our comprehensive analytics services. Using industry-standard tools like SPSS, Stata, R, and Python, we provide deep statistical analysis and beautiful visualizations.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop",
      features: [
        "Statistical analysis with SPSS and Stata",
        "Advanced analytics with R and Python",
        "Interactive dashboards and visualizations",
        "Predictive modeling and forecasting",
        "A/B testing and experimental design",
        "Market research and survey analysis",
        "Financial modeling and risk assessment",
        "Custom reporting and automation"
      ],
      benefits: [
        "Make data-driven decisions with confidence",
        "Identify trends and patterns in your data",
        "Optimize business processes and strategies",
        "Reduce risks through predictive insights",
        "Improve ROI across all business functions"
      ],
      process: [
        { step: 1, title: "Data Discovery", description: "Assess your data sources and analytical requirements" },
        { step: 2, title: "Analysis Plan", description: "Design comprehensive analytical approach and methodology" },
        { step: 3, title: "Data Processing", description: "Clean, transform, and prepare data for analysis" },
        { step: 4, title: "Analysis", description: "Perform statistical analysis and create visualizations" },
        { step: 5, title: "Insights", description: "Deliver actionable insights and recommendations" }
      ],
      pricing: {
        starter: { price: "$3,000", features: ["Basic analysis", "Standard reports", "Email support", "1 month delivery"] },
        professional: { price: "$8,000", features: ["Advanced analytics", "Custom dashboards", "Multiple tools", "3 months support", "Interactive reports"] },
        enterprise: { price: "Custom", features: ["Comprehensive analysis", "Real-time dashboards", "Dedicated analyst", "Ongoing support", "Custom tools"] }
      }
    },
    collection: {
      icon: <Database className="w-12 h-12" />,
      title: "Data Collection Tools",
      subtitle: "Sophisticated Data Gathering & Management Systems",
      description: "Build robust data collection and management systems that scale with your business. From survey platforms to IoT data pipelines, we create solutions that gather, process, and analyze information efficiently.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
      features: [
        "Custom survey and form platforms",
        "API development for data integration",
        "Real-time data processing pipelines",
        "Quality assurance and validation",
        "Automated data cleaning and transformation",
        "Secure data storage and management",
        "Compliance with data protection regulations",
        "Mobile and web data collection apps"
      ],
      benefits: [
        "Collect high-quality data at scale",
        "Automate data validation and cleaning",
        "Ensure compliance with regulations",
        "Reduce data collection costs",
        "Improve data accuracy and reliability"
      ],
      process: [
        { step: 1, title: "Requirements", description: "Define data collection needs and technical requirements" },
        { step: 2, title: "Architecture", description: "Design scalable data collection and processing architecture" },
        { step: 3, title: "Development", description: "Build custom tools and integration systems" },
        { step: 4, title: "Testing", description: "Comprehensive testing with real data scenarios" },
        { step: 5, title: "Deployment", description: "Launch with monitoring and ongoing maintenance" }
      ],
      pricing: {
        starter: { price: "$4,000", features: ["Basic collection tool", "Web interface", "Email support", "3 months support"] },
        professional: { price: "$12,000", features: ["Advanced features", "Mobile apps", "API integration", "6 months support", "Analytics dashboard"] },
        enterprise: { price: "Custom", features: ["Fully customized system", "Unlimited scale", "24/7 support", "SLA guarantee", "Advanced security"] }
      }
    },
    custom: {
      icon: <Code2 className="w-12 h-12" />,
      title: "Custom AI Solutions",
      subtitle: "Bespoke Artificial Intelligence Development",
      description: "Every business is unique, and so are its challenges. Our custom AI solutions are built from the ground up to address your specific needs, integrate with your existing systems, and scale with your growth.",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=400&fit=crop",
      features: [
        "Custom AI model development",
        "Proprietary algorithm design",
        "Legacy system integration",
        "Scalable cloud architecture",
        "Advanced API development",
        "Real-time processing capabilities",
        "Custom user interfaces",
        "Comprehensive documentation and training"
      ],
      benefits: [
        "Perfect fit for your unique requirements",
        "Competitive advantage through proprietary AI",
        "Full control over your AI systems",
        "Seamless integration with existing workflows",
        "Unlimited customization possibilities"
      ],
      process: [
        { step: 1, title: "Consultation", description: "Deep dive into your business needs and technical requirements" },
        { step: 2, title: "Solution Design", description: "Architect a custom AI solution tailored to your needs" },
        { step: 3, title: "Development", description: "Build your custom AI system with regular progress updates" },
        { step: 4, title: "Integration", description: "Seamlessly integrate with your existing systems and workflows" },
        { step: 5, title: "Support", description: "Ongoing maintenance, updates, and optimization" }
      ],
      pricing: {
        starter: { price: "$15,000", features: ["Basic custom solution", "6 months development", "Email support", "3 months support"] },
        professional: { price: "$50,000", features: ["Advanced AI system", "12 months development", "Dedicated team", "6 months support", "Training included"] },
        enterprise: { price: "Custom", features: ["Enterprise-grade solution", "Unlimited complexity", "24/7 support", "SLA guarantee", "Ongoing development"] }
      }
    }
  };

  const service = services[serviceId as keyof typeof services] || services.chatbot;

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            to="/"
            className="inline-flex items-center text-blue-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Services
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mr-4">
                  {service.icon}
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {service.title}
                  </h1>
                  <p className="text-xl text-blue-300">{service.subtitle}</p>
                </div>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed">
                {service.description}
              </p>
            </div>
            
            <div className="relative">
              <img 
                src={service.image} 
                alt={service.title}
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Key Features</h2>
              <div className="space-y-4">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Business Benefits</h2>
              <div className="space-y-6">
                {service.benefits.map((benefit, index) => (
                  <div key={index} className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-100">
                    <p className="text-gray-700 font-medium">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Process</h2>
            <p className="text-xl text-gray-600">How we deliver exceptional results</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {service.process.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{step.step}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Pricing Packages</h2>
            <p className="text-xl text-gray-600">Choose the package that fits your needs</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(service.pricing).map(([tier, details]) => (
              <div key={tier} className={`bg-white rounded-2xl shadow-lg border-2 p-8 ${tier === 'professional' ? 'border-blue-500 relative' : 'border-gray-200'}`}>
                {tier === 'professional' && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 capitalize">{tier}</h3>
                  <div className="text-4xl font-bold text-gray-900 mb-2">{details.price}</div>
                  {details.price !== 'Custom' && <p className="text-gray-500">One-time investment</p>}
                </div>
                <ul className="space-y-3 mb-8">
                  {details.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${tier === 'professional' 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg transform hover:scale-105' 
                  : 'bg-gray-100 text-gray-900 hover:bg-gray-200'}`}>
                  {details.price === 'Custom' ? 'Contact Us' : 'Get Started'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Let's discuss how {service.title.toLowerCase()} can transform your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Schedule Consultation
            </button>
            <button className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors border border-blue-400">
              View Case Studies
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
