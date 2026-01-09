import React from 'react'
import { FiCheckCircle, FiTrendingUp, FiAward, FiZap } from 'react-icons/fi'

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: <FiCheckCircle className="text-3xl" />,
      title: 'Accuracy',
      description: 'Precision-driven analysis with rigorous validation and quality assurance processes',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: <FiAward className="text-3xl" />,
      title: 'Trust',
      description: 'Transparent methodologies and verifiable results you can rely on for critical decisions',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: <FiZap className="text-3xl" />,
      title: 'Innovation',
      description: 'Cutting-edge AI and analytics technology that stays ahead of the curve',
      color: 'text-primary-600',
      bgColor: 'bg-primary-100'
    },
    {
      icon: <FiTrendingUp className="text-3xl" />,
      title: 'Clarity',
      description: 'Clear, actionable insights presented in an intuitive and understandable format',
      color: 'text-primary-600',
      bgColor: 'bg-primary-100'
    }
  ]

  return (
    <section className="section-container bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">TruthLens</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            The trusted platform for organizations that value transparency and intelligent insights
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="text-center p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-20 h-20 ${benefit.bgColor} ${benefit.color} rounded-2xl mb-6`}>
                {benefit.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {benefit.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Info Section */}
        {/*}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent mb-2">
              500+
            </div>
            <div className="text-gray-600 font-medium">Trusted Clients</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent mb-2">
              10M+
            </div>
            <div className="text-gray-600 font-medium">Data Points Analyzed</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent mb-2">
              99.9%
            </div>
            <div className="text-gray-600 font-medium">Accuracy Rate</div>
          </div>
        </div>
        {*/}
      </div>
    </section>
  )
}

export default WhyChooseUs

