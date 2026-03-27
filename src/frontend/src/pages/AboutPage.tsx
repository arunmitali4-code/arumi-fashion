import { Award, Leaf, Users } from "lucide-react";
import { motion } from "motion/react";

const values = [
  {
    icon: Award,
    title: "Uncompromising Quality",
    text: "Every Arumi piece is crafted from the world's finest fabrics, from Grade-A Mongolian cashmere to Italian silk, held to standards that rival the ateliers of Paris.",
  },
  {
    icon: Leaf,
    title: "Conscious Sustainability",
    text: "We believe luxury and responsibility are not at odds. Our supply chain is transparent, our packaging is compostable, and we plant a tree for every order placed.",
  },
  {
    icon: Users,
    title: "Radical Inclusivity",
    text: "True style has no size, no age, no boundaries. Arumi is designed for every body, celebrating the unique elegance that each person brings to our pieces.",
  },
];

const galleryImages = [
  {
    src: "/assets/generated/hero-woman.dim_1400x800.jpg",
    alt: "Arumi woman hero",
  },
  { src: "/assets/generated/hero-man.dim_700x900.jpg", alt: "Arumi man hero" },
  {
    src: "/assets/generated/collection-women.dim_800x500.jpg",
    alt: "Women's collection",
  },
  {
    src: "/assets/generated/collection-men.dim_800x500.jpg",
    alt: "Men's collection",
  },
  {
    src: "/assets/generated/product-1.dim_600x700.jpg",
    alt: "Noir silk blouse",
  },
  {
    src: "/assets/generated/product-3.dim_600x700.jpg",
    alt: "Charcoal blazer",
  },
];

export function AboutPage() {
  return (
    <main className="pt-16">
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <img
          src="/assets/generated/hero-woman.dim_1400x800.jpg"
          alt="About Arumi"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-background px-6"
        >
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-background/60 mb-4">
            Our Story
          </p>
          <h1 className="font-serif text-5xl md:text-7xl leading-tight">
            The Art of
            <br />
            <em>Refined Living</em>
          </h1>
        </motion.div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Founded 2019
          </p>
          <h2 className="font-serif text-3xl mb-8">
            A Vision for Accessible Luxury
          </h2>
          <p className="font-sans text-sm leading-relaxed text-muted-foreground mb-5">
            Arumi was founded with a singular vision: to bring the elegance of
            haute couture to the everyday wardrobe. Our pieces are crafted from
            the world&apos;s finest fabrics, designed to move with you through
            every chapter of life.
          </p>
          <p className="font-sans text-sm leading-relaxed text-muted-foreground mb-5">
            What began as a small atelier in Milan has grown into a global
            community of discerning individuals who refuse to choose between
            quality and conscience.
          </p>
          <p className="font-sans text-sm leading-relaxed text-muted-foreground">
            Today, Arumi operates across 40 countries, dressing everyone from
            CEOs to artists, all united by a desire for clothing that honours
            both the body and the soul.
          </p>
        </motion.div>
      </section>

      <section className="bg-beige py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-2">
              Our Beliefs
            </p>
            <h2 className="font-serif text-4xl">What We Stand For</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-10">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 border border-foreground/20 flex items-center justify-center mx-auto mb-5">
                  <v.icon size={20} />
                </div>
                <h3 className="font-serif text-xl mb-3">{v.title}</h3>
                <p className="font-sans text-sm leading-relaxed text-muted-foreground">
                  {v.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-2">
            The Collection
          </p>
          <h2 className="font-serif text-4xl">Crafted with Care</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="overflow-hidden aspect-square bg-beige"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
