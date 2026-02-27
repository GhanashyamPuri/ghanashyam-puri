function Footer() {
  return (
    <footer className="w-full border-t bg-white">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left */}
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Ghanashyam Puri. All rights reserved.
        </p>

        {/* Right */}
        <div className="flex items-center gap-6 text-sm text-gray-600">
          <a href="#" className="hover:text-blue-600 transition">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-blue-600 transition">
            Terms of Service
          </a>
          <a href="#" className="hover:text-blue-600 transition">
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer