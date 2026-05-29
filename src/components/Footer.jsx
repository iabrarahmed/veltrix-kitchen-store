export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10 mb-10">
          <div>
            <div className="flex flex-col leading-none mb-3">
              <span className="text-xl font-black tracking-widest text-white">VELTRIX</span>
              <span className="text-xs font-medium tracking-widest text-orange-400 uppercase">Services LLC</span>
            </div>
            <p className="text-gray-600 text-sm max-w-xs leading-relaxed">
              Premium kitchenware sourced directly from China's finest factories. Bringing restaurant-grade cooking to every home.
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <p className="text-white text-sm font-semibold mb-4">Products</p>
              <ul className="space-y-2 text-gray-600 text-sm">
                {['Carbon Steel Woks', 'Cast Iron Cookware', 'Knife Sets', 'Ceramic Pans', 'Accessories'].map((l) => (
                  <li key={l}><a href="#" className="hover:text-gray-400 transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-white text-sm font-semibold mb-4">Company</p>
              <ul className="space-y-2 text-gray-600 text-sm">
                {['About Us', 'Sourcing Process', 'Quality Control', 'Shipping', 'Contact'].map((l) => (
                  <li key={l}><a href="#" className="hover:text-gray-400 transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-700 text-sm">
            © 2025 Veltrix Services LLC. All rights reserved.
          </p>
          <div className="flex gap-6 text-gray-700 text-sm">
            {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map((l) => (
              <a key={l} href="#" className="hover:text-gray-400 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
