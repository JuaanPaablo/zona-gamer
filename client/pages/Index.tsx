import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { Zap, Shield, Headphones, ChevronRight } from "lucide-react";

export default function Index() {
  // Sample game data
  const featuredGame = {
    id: "1",
    title: "Dragon's Dogma 2",
    description: "Experimenta una aventura épica con la tecnología más avanzada",
    // Imagen de portada de Dragon's Dogma 2
    image:
      "/images/games/dragondogma.avif", // URL de ejemplo, reemplázala con la imagen de DD2
    price: 69.99,
    discount: 15,
    platforms: ["PC", "PlayStation 5", "Xbox Series X"],
  };

  const trendingGames = [
    {
      id: "2",
      title: "Baldur's Gate 3",
      // Imagen de Baldur's Gate 3
      image:
        "/images/games/baldurgate.avif",
      price: 59.99,
      discount: 10,
      rating: 5,
      reviews: 2543,
      platforms: ["PC", "PlayStation 5"],
      badge: "DESTACADO",
    },
    {
      id: "3",
      title: "Starfield",
      // Imagen de Starfield
      image:
        "/images/games/starfield.jpg",
      price: 69.99,
      discount: 20,
      rating: 4.5,
      reviews: 1847,
      platforms: ["Xbox Series X", "PC"],
    },
    {
      id: "4",
      title: "Final Fantasy XVI",
      // Imagen de Final Fantasy XVI
      image:
        "/images/games/finalfantasy.avif",
      price: 59.99,
      discount: 0,
      rating: 4.8,
      reviews: 3256,
      platforms: ["PlayStation 5"],
    },
    {
      id: "5",
      title: "Forspoken",
      // Imagen de Forspoken
      image:
        "/images/games/forspoken.jpg",
      price: 49.99,
      discount: 30,
      rating: 4,
      reviews: 892,
      platforms: ["PlayStation 5", "PC"],
    },
    {
      id: "6",
      title: "Cyberpunk 2077",
      // Imagen de Cyberpunk 2077
      image:
        "/images/games/cyberpunk.jpg",
      price: 39.99,
      discount: 35,
      rating: 4.6,
      reviews: 5421,
      platforms: ["PC", "PlayStation 5", "Xbox Series X"],
    },
    {
      id: "7",
      title: "Minecraft",
      // Imagen de Minecraft
      image:
        "/images/games/minecraft.webp",
      price: 26.99,
      discount: 0,
      rating: 4.9,
      reviews: 8932,
      platforms: ["PC", "PlayStation", "Xbox", "Nintendo"],
    },
    {
      id: "8",
      title: "Elden Ring",
      // Imagen de Elden Ring
      image:
        "/images/games/eldenring.jpg",
      price: 59.99,
      discount: 25,
      rating: 4.7,
      reviews: 4123,
      platforms: ["PC", "PlayStation 5", "Xbox Series X"],
    },
    {
      id: "9",
      title: "The Legend of Zelda",
      // Imagen de The Legend of Zelda: Tears of the Kingdom (asumiendo el último)
      image:
        "/images/games/zelda.jpg",
      price: 49.99,
      discount: 5,
      rating: 5,
      reviews: 3891,
      platforms: ["Nintendo Switch"],
    },
  ];

  const preOrderGames = [
    {
      id: "10",
      title: "Helldivers 2",
      // Imagen de Helldivers 2
      image:
        "/images/games/helldrivers.jpg",
      price: 39.99,
      discount: 20,
      rating: 4.5,
      reviews: 543,
      platforms: ["PC", "PlayStation 5"],
      badge: "RESERVA",
      countdown: "En 15 días",
    },
    {
      id: "11",
      title: "Final Fantasy VII Remake",
      // Imagen de Final Fantasy VII Remake
      image:
        "/images/games/final.webp",
      price: 69.99,
      discount: 30,
      rating: 4.8,
      reviews: 2134,
      platforms: ["PlayStation 5"],
      badge: "PRÓXIMO",
      countdown: "En 22 días",
    },
    {
      id: "12",
      title: "Indiana Jones Adventure",
      // Imagen de Indiana Jones Adventure
      image:
        "/images/games/indiana.jpg",
      price: 59.99,
      discount: 40,
      rating: 0,
      reviews: 0,
      platforms: ["Xbox Series X", "PC"],
      badge: "PRÓXIMO",
      countdown: "En 45 días",
    },
    {
      id: "13",
      title: "Dragon Age Dreadwolf",
      // Imagen de Dragon Age Dreadwolf
      image:
        "/images/games/dragonage.jpg",
      price: 64.99,
      discount: 50,
      rating: 0,
      reviews: 0,
      platforms: ["PC", "PlayStation 5", "Xbox Series X"],
      badge: "PRÓXIMO",
      countdown: "En 60 días",
    },
    {
      id: "14",
      title: "Stalker 2",
      // Imagen de Stalker 2
      image:
        "/images/games/stalker2.jpg",
      price: 69.99,
      discount: 10,
      rating: 0,
      reviews: 0,
      platforms: ["PC", "Xbox Series X"],
      badge: "RESERVA",
      countdown: "En 35 días",
    },
    {
      id: "15",
      title: "Black Myth Wukong",
      // Imagen de Black Myth Wukong
      image:
        "/images/games/wukongjpeg.jpeg",
      price: 59.99,
      discount: 25,
      rating: 4.6,
      reviews: 1823,
      platforms: ["PC", "PlayStation 5"],
      badge: "RESERVA",
      countdown: "En 8 días",
    },
  ];

  const valueProps = [
    {
      icon: Zap,
      title: "Súper Rápido",
      description: "Descarga digital instantánea. Acceso inmediato a tu juego.",
    },
    {
      icon: Shield,
      title: "Fiable y Seguro",
      description: "Transacciones encriptadas. Garantía de entrega.",
    },
    {
      icon: Headphones,
      title: "Soporte 24/7",
      description: "Asistencia disponible en español todo el tiempo.",
    },
  ];

  return (
    <Layout>
      {/* Featured Banner */}
      <section className="relative h-96 md:h-[500px] overflow-hidden group">
        <div className="absolute inset-0">
          <img
            src={featuredGame.image}
            alt={featuredGame.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent"></div>
        </div>

        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <div className="max-w-lg">
            <div className="text-sm font-bold text-accent mb-2 uppercase tracking-widest">
              Juego Destacado
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {featuredGame.title}
            </h1>
            <p className="text-muted-foreground mb-6">
              {featuredGame.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {featuredGame.platforms.map((platform) => (
                <span
                  key={platform}
                  className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full border border-primary"
                >
                  {platform}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="text-4xl font-bold text-primary">
                $
                {(
                  featuredGame.price *
                  (1 - (featuredGame.discount || 0) / 100)
                ).toFixed(2)}
              </div>
              {featuredGame.discount && (
                <>
                  <div className="text-xl text-muted-foreground line-through">
                    ${featuredGame.price.toFixed(2)}
                  </div>
                  <div className="px-3 py-1 bg-accent text-accent-foreground font-bold rounded">
                    -{featuredGame.discount}%
                  </div>
                </>
              )}
            </div>

            <div className="flex gap-4">
              <button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 px-8 rounded-lg transition-colors duration-200 text-lg">
                Comprar Ahora
              </button>
              <button className="border border-primary text-primary hover:bg-primary/10 font-bold py-3 px-8 rounded-lg transition-colors duration-200">
                Ver Detalles
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="bg-secondary/30 border-y border-border py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {valueProps.map((prop, index) => {
              const Icon = prop.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-primary/20 text-primary mb-4">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {prop.title}
                  </h3>
                  <p className="text-muted-foreground">{prop.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                En Tendencias
              </h2>
              <p className="text-muted-foreground">
                Los juegos más populares y vendidos ahora mismo
              </p>
            </div>
            <a
              href="#"
              className="hidden md:flex items-center gap-2 text-primary hover:text-accent transition-colors font-bold"
            >
              Ver Todo
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {trendingGames.map((game) => (
              <ProductCard key={game.id} {...game} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <a
              href="#"
              className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors font-bold"
            >
              Ver Todo
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Pre-orders Section */}
      <section className="py-12 md:py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Próximos Estrenos & Reservas
              </h2>
              <p className="text-muted-foreground">
                Los juegos más esperados están aquí. Reserva ahora y obtén acceso
                prioritario.
              </p>
            </div>
            <a
              href="#"
              className="hidden md:flex items-center gap-2 text-primary hover:text-accent transition-colors font-bold"
            >
              Ver Todos
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {preOrderGames.map((game) => (
              <ProductCard key={game.id} {...game} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <a
              href="#"
              className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors font-bold"
            >
              Ver Todos
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-lg border border-primary/30 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 p-8 md:p-12">
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                ¿Eres Nuevo en Zona Gamers?
              </h2>
              <p className="text-muted-foreground mb-6">
                Regístrate ahora y obtén un descuento exclusivo de 10% en tu
                primer compra.
              </p>
              <button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 px-8 rounded-lg transition-colors duration-200">
                Crear Cuenta Gratis
              </button>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full -ml-48 -mb-48 blur-3xl"></div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
