import { Users, Award, Target, Zap } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Projects Delivered', value: '500+', icon: <Target className="w-6 h-6" /> },
    { label: 'Happy Clients', value: '200+', icon: <Users className="w-6 h-6" /> },
    { label: 'Years Experience', value: '10+', icon: <Award className="w-6 h-6" /> },
    { label: 'Success Rate', value: '98%', icon: <Zap className="w-6 h-6" /> },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                NeuralForge
              </span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded by a team of AI researchers and data scientists, NeuralForge has been at the 
              forefront of artificial intelligence innovation for over a decade. We specialize in 
              transforming complex business challenges into intelligent, scalable solutions.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our mission is to democratize AI technology, making it accessible and practical for 
              businesses of all sizes. From Fortune 500 companies to innovative startups, we've 
              helped organizations harness the power of AI to drive growth and efficiency.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                  <div className="flex items-center mb-3">
                    <div className="text-blue-600 mr-3">
                      {stat.icon}
                    </div>
                    <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
                alt="NeuralForge Team"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
            <div className="absolute top-8 right-8 w-full h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl opacity-10"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-20 blur-xl"></div>
          </div>
        </div>

        <div className="mt-20 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Excellence</h4>
              <p className="text-gray-600">We deliver only the highest quality solutions, ensuring every project exceeds expectations.</p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Innovation</h4>
              <p className="text-gray-600">We stay ahead of the curve, incorporating the latest AI technologies and methodologies.</p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Partnership</h4>
              <p className="text-gray-600">We work closely with our clients as true partners in their digital transformation journey.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
