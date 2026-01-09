import React from 'react'
import { FiTarget, FiEye, FiShield } from 'react-icons/fi'

const About = () => {
  return (
    <section id="about" className="section-container bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">TruthLens</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Empowering decision makers with transparent, intelligent insights
          </p>
        </div>

        {/* Mission and Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* Mission */}
          <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-8 rounded-2xl">
            <div className="flex items-center mb-4">
              <FiTarget className="text-4xl text-primary-600 mr-4" />
              <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              To revolutionize how organizations understand and interact with data by providing 
              AI-powered analytics, transparent reporting, and intelligent insights that drive 
              informed decision-making. We believe that truth and transparency are fundamental 
              to building trust and creating value.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-gradient-to-br from-primary-100 to-primary-50 p-8 rounded-2xl">
            <div className="flex items-center mb-4">
              <FiEye className="text-4xl text-primary-600 mr-4" />
              <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              To become the leading platform for data transparency and intelligent analysis, 
              empowering companies, journalists, researchers, and decision makers worldwide 
              to see beyond the numbers and uncover the truth that drives meaningful action 
              and positive change.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
              <FiShield className="text-2xl text-primary-600" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-3">Transparency</h4>
            <p className="text-gray-600">
              Complete visibility into data sources, methodologies, and analysis processes
            </p>
          </div>

          <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
              <FiShield className="text-2xl text-primary-600" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-3">Trust</h4>
            <p className="text-gray-600">
              Building confidence through accurate, reliable, and verifiable insights
            </p>
          </div>

          <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
              <FiTarget className="text-2xl text-primary-600" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-3">Intelligence</h4>
            <p className="text-gray-600">
              Advanced AI and analytics to extract meaningful patterns and insights
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

