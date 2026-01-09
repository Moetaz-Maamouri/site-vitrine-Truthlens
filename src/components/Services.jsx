import React from 'react'
import { FiBarChart2,FiCpu, FiFileText, FiLayout } from 'react-icons/fi'

const Services = () => {
  const services = [
    {
      icon: <FiBarChart2 className="text-4xl" />,
      title: 'Data Analysis',
      description: 'Advanced statistical analysis and data processing to uncover patterns, trends, and insights from complex datasets. Our tools help you make sense of large volumes of data with precision and clarity.',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: <FiCpu  className="text-4xl" />,
      title: 'AI-Powered Insights',
      description: 'Leverage cutting-edge artificial intelligence and machine learning algorithms to generate predictive insights, automate analysis, and discover hidden correlations in your data.',
      gradient: 'from-primary-500 to-primary-600'
    },
    {
      icon: <FiFileText className="text-4xl" />,
      title: 'Transparency Reports',
      description: 'Generate comprehensive, easy-to-understand reports that clearly show data sources, methodologies, and findings. Perfect for stakeholders who need to understand the "why" behind the numbers.',
      gradient: 'from-primary-500 to-primary-600'
    },
    {
      icon: <FiLayout className="text-4xl" />,
      title: 'Smart Dashboards',
      description: 'Create interactive, real-time dashboards that visualize your data beautifully. Customizable widgets, filters, and drill-down capabilities give you the insights you need at a glance.',
      gradient: 'from-indigo-500 to-indigo-600'
    }
  ]

  return (
    <section id="services" className="section-container bg-gradient-to-br from-white to-primary-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive solutions for all your data analysis and transparency needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${service.gradient} text-white rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services

