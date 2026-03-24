import Link from 'next/link'

const Nav = () => {
    return (
        <nav className="bg-yellow-200 text-white rounded-full px-6 py-3 flex items-center justify-between max-w-6xl mx-auto mt-6 shadow-lg">
            <div className="flex items-center gap-3 me-10">

                <div className="w-6 h-6 flex flex-wrap gap-0.5 animate-pulse">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <span className="font-bold text-lg tracking-wide">Happy recreaciones</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
                <Link href="/sobre-nosotros" className="text-sm font-medium hover:text-gray-300 transition-colors">
                    Sobre nosotros
                </Link>
                <Link href="/galeria" className="text-sm font-medium hover:text-gray-300 transition-colors">
                    Galería
                </Link>
                <Link href="/nose" className="text-sm font-medium hover:text-gray-300 transition-colors">
                    noSe:)
                </Link>

                <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors">
                    Call to action
                </button>
            </div>
        </nav>
    )
}

export default Nav