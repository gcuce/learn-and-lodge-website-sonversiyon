import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-[#f5f5f0] py-6 border-t border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center">
            <Image src="/images/ll-20logo.png" alt="Learn & Lodge" width={60} height={60} className="h-12 w-auto" />
          </div>

          {/* Copyright and Social Links */}
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-sm text-gray-600">
            <span>© 2025 Learn & Lodge</span>
            <span className="hidden md:inline">·</span>
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/learnandlodge"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#566238] transition-colors"
                aria-label="LinkedIn"
              >
                LinkedIn
              </a>
              <span>·</span>
              <a
                href="https://www.instagram.com/learnandlodge"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#566238] transition-colors"
                aria-label="Instagram"
              >
                Instagram
              </a>
              <span>·</span>
              <a
                href="https://www.facebook.com/LearnandLodge"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#566238] transition-colors"
                aria-label="Facebook"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
