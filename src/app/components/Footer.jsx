import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-50 py-16 px-8 mt-20 border-t border-gray-200 text-gray-700">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Columna 1: Los "bloques grandes" transformados en tarjetas de marca */}
        <div className="flex flex-col gap-6">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
            <h3 className="text-2xl font-black text-black mb-3">Happy Recreaciones</h3>
            <p className="text-sm leading-relaxed">
              Llevamos la diversión y la alegría a cada rincón. Somos expertos en crear momentos inolvidables para tus eventos, fiestas y celebraciones infantiles.
            </p>
          </div>
          
          <div className="bg-black text-white p-6 rounded-2xl shadow-md flex items-center justify-between">
            <span className="font-medium text-sm">¿Listo para celebrar?</span>
            <Link href="/contacto" className="bg-white text-black px-5 py-2 rounded-full text-xs font-bold hover:bg-gray-200 transition-colors">
              Cotizar ahora
            </Link>
          </div>
        </div>

        {/* Columna 2: Las líneas de texto (Links) y los cuadrados (Redes Sociales) */}
        <div className="flex flex-col gap-8 md:pl-8">
          <div className="flex flex-col space-y-3">
            <h4 className="font-bold text-lg text-black mb-2">Explora</h4>
            <Link href="/sobre-nosotros" className="text-sm hover:text-black hover:translate-x-1 transition-all w-fit">Sobre nosotros</Link>
            <Link href="/galeria" className="text-sm hover:text-black hover:translate-x-1 transition-all w-fit">Galería de eventos</Link>
            <Link href="/servicios" className="text-sm hover:text-black hover:translate-x-1 transition-all w-fit">Nuestros servicios</Link>
            <Link href="/faq" className="text-sm hover:text-black hover:translate-x-1 transition-all w-fit">Preguntas frecuentes</Link>
          </div>
          
          <div>
            <h4 className="font-bold text-lg text-black mb-4">Síguenos</h4>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center font-bold text-black hover:-translate-y-1 hover:shadow-md transition-all">
                Ig
              </a>
              <a href="#" className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center font-bold text-black hover:-translate-y-1 hover:shadow-md transition-all">
                Fb
              </a>
              <a href="#" className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center font-bold text-black hover:-translate-y-1 hover:shadow-md transition-all">
                Tk
              </a>
            </div>
          </div>
        </div>

        {/* Columna 3: Información, Copyright y firma de la agencia */}
        <div className="flex flex-col gap-4 text-sm">
          <div className="space-y-4 mb-8">
            <h4 className="font-bold text-lg text-black mb-2">Contacto</h4>
            <p className="flex items-center gap-2">📍 Cali, Colombia</p>
            <p className="flex items-center gap-2">📞 +57 300 000 0000</p>
            <p className="flex items-center gap-2">✉️ hola@happyrecreaciones.com</p>
          </div>
           
          <div className="space-y-2 mt-auto border-t border-gray-200 pt-6">
            <p className="font-medium text-black">© 2026 Happy Recreaciones. Todos los derechos reservados.</p>
            <div className="flex gap-4 pt-2">
              <Link href="/terminos" className="hover:text-black hover:underline transition-all">Términos de uso</Link>
              <Link href="/privacidad" className="hover:text-black hover:underline transition-all">Políticas de privacidad</Link>
            </div>
            
            <p className="mt-8 text-xs text-gray-500">
              Diseñado por <a href="https://tu-sitio-web.com" target="_blank" rel="noopener noreferrer" className="font-black text-black tracking-widest hover:underline ml-1">XEN DIGITAL</a>
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}