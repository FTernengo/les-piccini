import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = { title: 'Nosotros' }

export default function NosotrosPage() {
  return (
    <div>
      {/* Hero */}
      <div className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <Image
          src="/images/2ABD3069-3F38-458F-A6C8-43EE935BD617.webp"
          alt="Les Piccini — Nuestra tienda"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1
            className="text-white text-center"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(2rem, 6vw, 5rem)', letterSpacing: '0.2em' }}
          >
            NOSOTROS
          </h1>
        </div>
      </div>

      {/* Mission */}
      <div className="section-pad py-20 max-w-3xl mx-auto text-center">
        <p className="label-caps text-[var(--color-gold)] mb-6">NUESTRA HISTORIA</p>
        <h2
          style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)', letterSpacing: '0.06em', lineHeight: 1.3 }}
        >
          GRECCI nace para compartir momentos de felicidad
        </h2>
        <p className="text-[var(--color-lp-muted)] mt-8 leading-relaxed" style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', letterSpacing: '0.04em' }}>
          Somos una marca peruana que nació del amor por las fibras naturales y el diseño consciente.
          Creemos que cada prenda debe ser una experiencia — en el tacto, en el color, en la historia
          que cuenta. Por eso trabajamos solo con materiales de origen natural: algodón, lino, merino
          y alpaca peruanos.
        </p>
        <p className="text-[var(--color-lp-muted)] mt-6 leading-relaxed" style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', letterSpacing: '0.04em' }}>
          Cada tela es irrepetible. Cada colección es limitada. Lo que ves hoy, no lo verás mañana.
          Esa es nuestra promesa.
        </p>
      </div>

      {/* Values */}
      <div className="bg-[var(--color-cream-dark)] section-pad py-20">
        <p className="label-caps text-[var(--color-gold)] text-center mb-14">NUESTROS VALORES</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {[
            {
              title: 'Alegría',
              text: 'Diseñamos prendas que hacen sonreír — en el momento de abrir el paquete, al ponérselas, al recibir el primer piropo.',
            },
            {
              title: 'Actitud de Servicio',
              text: 'Cada cliente es parte de nuestra familia. Respondemos rápido, asesoramos con honestidad y acompañamos cada compra.',
            },
            {
              title: 'Producto',
              text: 'No cedemos en calidad. Fibras naturales, confección cuidadosa, colores que duran. El producto habla por sí solo.',
            },
            {
              title: 'Confianza',
              text: 'Somos transparentes en todo: materiales, precios, plazos de entrega. Lo que prometemos, lo cumplimos.',
            },
          ].map(v => (
            <div key={v.title}>
              <h3 className="heading-display text-xl mb-3">{v.title}</h3>
              <p className="text-[var(--color-lp-muted)] leading-relaxed" style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', letterSpacing: '0.04em' }}>
                {v.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="section-pad py-20 text-center">
        <p className="label-caps text-[var(--color-lp-muted)] mb-4">¿LISTA PARA TU PRÓXIMA PIEZA?</p>
        <h2 className="heading-display text-2xl md:text-4xl mb-8">Explora la colección</h2>
        <a href="/productos" className="btn-lp-primary" style={{ display: 'inline-block', width: 'auto', padding: '1rem 3rem' }}>
          VER PRODUCTOS
        </a>
      </div>
    </div>
  )
}
