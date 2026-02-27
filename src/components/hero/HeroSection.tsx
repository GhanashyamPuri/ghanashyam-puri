function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-gray-50">
      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
        Hi, I’m Ghanashyam Puri
      </h1>

      {/* Subheading */}
      <p className="mt-4 max-w-2xl text-lg text-gray-600">
        Computer Engineer • Web Developer • AI & IoT Enthusiast
      </p>

      {/* Action Buttons */}
      <div className="mt-8 flex gap-4">
        <button className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition">
          View Projects
        </button>

        <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition">
          Contact Me
        </button>
      </div>
    </section>
  )
}

export default HeroSection