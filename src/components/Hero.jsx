import React from 'react'

const Hero = () => {
  const handleGetStarted = () => {
    const contactSection = document.querySelector('#contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white to-primary-50"
    >
      <div className="max-w-7xl mx-auto text-center">
        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight animate-fade-in">
          See the{' '}
          <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
            Truth
          </span>
          <br />
          Behind the Data
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed animate-fade-in-delay-1">
          TruthLens empowers companies, journalists, researchers, and decision makers with
          AI-powered insights, advanced analytics, and transparent data visualization
          to make informed decisions with confidence.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-delay-2">
          <button
            onClick={handleGetStarted}
            className="btn-primary text-base sm:text-lg px-10 py-4"
          >
            Get Started
          </button>
          <button
            onClick={() => {
              const aboutSection = document.querySelector('#about')
              if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: 'smooth' })
              }
            }}
            className="btn-secondary text-base sm:text-lg px-10 py-4"
          >
            Learn More
          </button>
        </div>

        {/* Stats or Features Preview */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto animate-fade-in-delay-3">
          <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="text-3xl font-bold text-primary-600 mb-2">100%</div>
            <div className="text-gray-600">Transparency</div>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="text-3xl font-bold text-primary-600 mb-2">AI</div>
            <div className="text-gray-600">Powered Insights</div>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="text-3xl font-bold text-primary-600 mb-2">Real-time</div>
            <div className="text-gray-600">Data Analysis</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

