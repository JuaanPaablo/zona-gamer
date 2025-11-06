import { Star, ShoppingCart } from "lucide-react";

interface ProductCardProps {
  id: string;
  title: string;
  image: string;
  price: number;
  discount?: number;
  rating?: number;
  reviews?: number;
  platforms: string[];
  badge?: string;
  countdown?: string;
}

export default function ProductCard({
  id,
  title,
  image,
  price,
  discount,
  rating,
  reviews,
  platforms,
  badge,
  countdown,
}: ProductCardProps) {
  const discountedPrice = discount ? price * (1 - discount / 100) : price;

  return (
    <div className="group bg-card hover:bg-secondary/50 border border-border rounded-lg overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/20 flex flex-col h-full">
      {/* Image container */}
      <div className="relative overflow-hidden bg-secondary h-40 md:h-48">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Badge */}
        {badge && (
          <div className="absolute top-2 right-2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold">
            {badge}
          </div>
        )}

        {/* Discount badge */}
        {discount && (
          <div className="absolute top-2 left-2 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-bold">
            -{discount}%
          </div>
        )}

        {/* Countdown */}
        {countdown && (
          <div className="absolute bottom-2 left-2 right-2 bg-black/80 text-primary text-xs font-bold text-center py-1 rounded">
            {countdown}
          </div>
        )}

        {/* Quick add to cart */}
        <button className="absolute bottom-2 right-2 bg-primary hover:bg-primary/90 text-primary-foreground p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ShoppingCart className="w-4 h-4" />
        </button>
      </div>

      {/* Content */}
      <div className="p-3 md:p-4 flex flex-col flex-1">
        {/* Platforms */}
        <div className="flex gap-1 mb-2 flex-wrap">
          {platforms.map((platform) => (
            <span
              key={platform}
              className="text-xs bg-secondary px-2 py-1 rounded text-muted-foreground"
            >
              {platform}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="font-bold text-sm md:text-base text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>

        {/* Rating */}
        {rating && (
          <div className="flex items-center gap-1 mb-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.floor(rating)
                      ? "fill-accent text-accent"
                      : "text-muted-foreground"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              ({reviews} reseñas)
            </span>
          </div>
        )}

        {/* Prices */}
        <div className="mt-auto pt-3 border-t border-border">
          <div className="flex items-center gap-2">
            <span className="text-lg md:text-xl font-bold text-primary">
              ${discountedPrice.toFixed(2)}
            </span>
            {discount && (
              <span className="text-xs md:text-sm text-muted-foreground line-through">
                ${price.toFixed(2)}
              </span>
            )}
          </div>
          <button className="w-full mt-3 bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-2 rounded-lg transition-colors duration-200 text-sm">
            Comprar
          </button>
        </div>
      </div>
    </div>
  );
}
