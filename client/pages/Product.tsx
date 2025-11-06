import Layout from "@/components/Layout";
import { Star, ShoppingCart, Heart, Share2, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function Product() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const product = {
    id: "1",
    title: "Baldur's Gate 3: Deluxe Edition",
    platforms: ["PC", "PlayStation 5"],
    price: 69.99,
    discount: 10,
    rating: 4.9,
    reviews: 2543,
    description:
      "Embárcate en una aventura épica de misterio y magia en Baldur's Gate 3. Eres un aventurero que acaba de ser reclutado por una banda de aventureros heróicos para combatir las fuerzas del mal.",
    longDescription: `Baldur's Gate 3 ofrece la experiencia más inmersiva en un juego de rol jamás creado. 

Con un sistema de combate profundo y estratégico, miles de horas de contenido, y un mundo vivo que responde a tus decisiones, cada partida es única.

Características principales:
• Libertad total para jugar como desees
• Sistema de combate basado en Dungeons & Dragons 5ª edición
• Multitudes de personajes con personalidades complejas
• Graficos de última generación
• Soporte para modalidad multijugador cooperativo
• Campañas de larga duración
`,
    images: [
      "https://images.unsplash.com/photo-1535869452e6c6f5d6a7e3f3f3f3f3f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1538481143235-b716cc4b8435?w=800&h=600&fit=crop",
    ],
    systemRequirements: {
      minimum: {
        os: "Windows 10/11 (64-bit)",
        processor: "Intel i7-9700K / AMD Ryzen 5 3600",
        memory: "16 GB RAM",
        graphics: "NVIDIA RTX 2080 / AMD RX 5700 XT",
        storage: "150 GB SSD",
      },
      recommended: {
        os: "Windows 10/11 (64-bit)",
        processor: "Intel i9-10900K / AMD Ryzen 7 5800X3D",
        memory: "32 GB RAM",
        graphics: "NVIDIA RTX 3070 / AMD RX 6800 XT",
        storage: "150 GB SSD",
      },
    },
    customerReviews: [
      {
        author: "Carlos M.",
        rating: 5,
        title: "Mejor juego de rol del año",
        text: "Simplemente increíble. La narrativa, el mundo, todo es perfecto.",
        date: "2024-01-15",
        helpful: 324,
      },
      {
        author: "Sandra L.",
        rating: 4,
        title: "Excelente, pero con algunos bugs",
        text: "Gran juego pero tiene algunos problemas de rendimiento en PC.",
        date: "2024-01-10",
        helpful: 156,
      },
      {
        author: "Juan P.",
        rating: 5,
        title: "Me enganché completamente",
        text: "Llevo 80 horas jugando y aún no termino. Totalmente recomendado.",
        date: "2024-01-05",
        helpful: 287,
      },
    ],
  };

  const discountedPrice = product.price * (1 - (product.discount || 0) / 100);

  return (
    <Layout>
      <div className="bg-background">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <a href="/" className="hover:text-primary">
              Home
            </a>
            <ChevronRight className="w-4 h-4" />
            <a href="#" className="hover:text-primary">
              Juegos PC
            </a>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">{product.title}</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Gallery */}
            <div>
              <div className="relative overflow-hidden rounded-lg border border-border bg-secondary mb-4 h-96">
                <img
                  src={product.images[selectedImage]}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`overflow-hidden rounded-lg border-2 transition-colors ${
                      selectedImage === index
                        ? "border-primary"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-24 object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <div className="flex flex-wrap gap-2 mb-3">
                  {product.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full border border-primary"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
                <h1 className="text-4xl font-bold text-foreground mb-3">
                  {product.title}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < Math.floor(product.rating)
                              ? "fill-accent text-accent"
                              : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-bold text-foreground">
                      {product.rating}
                    </span>
                  </div>
                  <span className="text-muted-foreground">
                    ({product.reviews} reseñas)
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-muted-foreground mb-6">{product.description}</p>

              {/* Price section */}
              <div className="bg-secondary/50 border border-border rounded-lg p-6 mb-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-5xl font-bold text-primary">
                    ${discountedPrice.toFixed(2)}
                  </div>
                  {product.discount && (
                    <>
                      <div className="text-2xl text-muted-foreground line-through">
                        ${product.price.toFixed(2)}
                      </div>
                      <div className="px-4 py-2 bg-accent text-accent-foreground font-bold rounded">
                        -{product.discount}%
                      </div>
                    </>
                  )}
                </div>

                {/* Quantity selector */}
                <div className="flex items-center gap-4 mb-6">
                  <label className="text-foreground font-bold">Cantidad:</label>
                  <div className="flex items-center border border-border rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 hover:bg-secondary"
                    >
                      −
                    </button>
                    <span className="px-4 py-2">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2 hover:bg-secondary"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Add to cart buttons */}
                <div className="flex gap-4">
                  <button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                    <ShoppingCart className="w-5 h-5" />
                    Agregar al Carrito
                  </button>
                  <button className="p-3 border border-border hover:bg-secondary rounded-lg transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>

                {/* Info messages */}
                <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <p>✓ Entrega digital instantánea</p>
                  <p>✓ Transacción segura y encriptada</p>
                  <p>✓ Acceso de por vida</p>
                </div>
              </div>

              {/* Share buttons */}
              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 py-2 border border-border hover:bg-secondary rounded-lg transition-colors">
                  <Share2 className="w-5 h-5" />
                  Compartir
                </button>
              </div>
            </div>
          </div>

          {/* Detailed Description */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="border border-border rounded-lg p-6 mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Descripción
                </h2>
                <div className="text-muted-foreground whitespace-pre-wrap">
                  {product.longDescription}
                </div>
              </div>

              {/* System Requirements */}
              <div className="border border-border rounded-lg p-6 mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Requisitos del Sistema
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Minimum */}
                  <div>
                    <h3 className="font-bold text-foreground mb-3 text-lg">
                      Mínimos
                    </h3>
                    <ul className="space-y-2 text-muted-foreground text-sm">
                      <li>
                        <strong>SO:</strong>{" "}
                        {product.systemRequirements.minimum.os}
                      </li>
                      <li>
                        <strong>Procesador:</strong>{" "}
                        {product.systemRequirements.minimum.processor}
                      </li>
                      <li>
                        <strong>RAM:</strong>{" "}
                        {product.systemRequirements.minimum.memory}
                      </li>
                      <li>
                        <strong>Gráficos:</strong>{" "}
                        {product.systemRequirements.minimum.graphics}
                      </li>
                      <li>
                        <strong>Almacenamiento:</strong>{" "}
                        {product.systemRequirements.minimum.storage}
                      </li>
                    </ul>
                  </div>

                  {/* Recommended */}
                  <div>
                    <h3 className="font-bold text-foreground mb-3 text-lg">
                      Recomendados
                    </h3>
                    <ul className="space-y-2 text-muted-foreground text-sm">
                      <li>
                        <strong>SO:</strong>{" "}
                        {product.systemRequirements.recommended.os}
                      </li>
                      <li>
                        <strong>Procesador:</strong>{" "}
                        {product.systemRequirements.recommended.processor}
                      </li>
                      <li>
                        <strong>RAM:</strong>{" "}
                        {product.systemRequirements.recommended.memory}
                      </li>
                      <li>
                        <strong>Gráficos:</strong>{" "}
                        {product.systemRequirements.recommended.graphics}
                      </li>
                      <li>
                        <strong>Almacenamiento:</strong>{" "}
                        {product.systemRequirements.recommended.storage}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Reviews */}
              <div className="border border-border rounded-lg p-6">
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Reseñas de Clientes
                </h2>

                <div className="space-y-6">
                  {product.customerReviews.map((review, index) => (
                    <div
                      key={index}
                      className="pb-6 border-b border-border last:border-0"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-bold text-foreground">
                            {review.author}
                          </h4>
                          <div className="flex items-center gap-2">
                            <div className="flex gap-0.5">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating
                                      ? "fill-accent text-accent"
                                      : "text-muted-foreground"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-muted-foreground">
                              {review.date}
                            </span>
                          </div>
                        </div>
                      </div>
                      <h5 className="font-bold text-foreground mb-2">
                        {review.title}
                      </h5>
                      <p className="text-muted-foreground mb-3">{review.text}</p>
                      <button className="text-primary hover:text-accent text-sm font-bold">
                        ¿Útil? ({review.helpful})
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar - Quick info */}
            <div>
              <div className="bg-secondary/50 border border-border rounded-lg p-6 sticky top-24">
                <h3 className="font-bold text-foreground mb-4">
                  Información Rápida
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-muted-foreground">GÉNERO</p>
                    <p className="text-foreground font-bold">RPG de acción</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">DESARROLLADOR</p>
                    <p className="text-foreground font-bold">Larian Studios</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">EDITOR</p>
                    <p className="text-foreground font-bold">Larian Studios</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">FECHA LANZAMIENTO</p>
                    <p className="text-foreground font-bold">3 Agosto 2023</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">CLASIFICACIÓN</p>
                    <p className="text-foreground font-bold">ESRB M (17+)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
