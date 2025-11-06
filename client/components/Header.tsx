import { Link } from "react-router-dom";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const platforms = ["PC", "PlayStation", "Xbox", "Nintendo"];
  const navItems = ["Tendencias", "Reservas", "Próximos Estrenos", "Soporte"];

  return (
    <header className="w-full bg-card border-b border-border sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-secondary/50 border-b border-border">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center text-sm">
          <div className="text-muted-foreground">
            Envíos rápidos en toda Ecuador
          </div>
          <div className="flex gap-4 text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">
              Contacto
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Ayuda
            </a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-8 mb-4">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <div className="text-2xl font-bold tracking-tight">
              <span className="text-primary">ZONA</span>
              <span className="text-foreground ml-2">GAMERS</span>
              <div className="text-xs text-accent mt-1">ECUADOR</div>
            </div>
          </Link>

          {/* Search bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Buscar juegos..."
                className="w-full bg-secondary/80 border border-border rounded-lg pl-4 pr-10 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            </div>
          </div>

          {/* Right icons */}
          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
              <User className="w-5 h-5 text-foreground" />
            </button>
            <button className="relative p-2 hover:bg-secondary rounded-lg transition-colors">
              <ShoppingCart className="w-5 h-5 text-foreground" />
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-secondary rounded-lg"
          >
            {isOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Platform filters and navigation */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Platforms - Desktop */}
          <div className="hidden md:flex gap-3">
            {platforms.map((platform) => (
              <button
                key={platform}
                className="px-4 py-2 bg-secondary/50 hover:bg-secondary hover:border-primary border border-border rounded-lg text-sm font-medium text-foreground transition-colors"
              >
                {platform}
              </button>
            ))}
          </div>

          {/* Navigation items */}
          <nav className="hidden md:flex gap-6">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Search bar - Mobile */}
          <div className="md:hidden w-full">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar juegos..."
                className="w-full bg-secondary/80 border border-border rounded-lg pl-4 pr-10 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-secondary/50 border-t border-border">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <div className="text-xs font-semibold text-muted-foreground uppercase">
                Plataformas
              </div>
              {platforms.map((platform) => (
                <button
                  key={platform}
                  className="text-left px-3 py-2 rounded-lg hover:bg-secondary text-foreground"
                >
                  {platform}
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-2 border-t border-border pt-4">
              <div className="text-xs font-semibold text-muted-foreground uppercase">
                Navegación
              </div>
              {navItems.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-left px-3 py-2 rounded-lg hover:bg-secondary text-foreground"
                >
                  {item}
                </a>
              ))}
            </div>
            <div className="flex gap-3 border-t border-border pt-4">
              <button className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-secondary rounded-lg">
                <User className="w-4 h-4" />
                <span>Cuenta</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-secondary rounded-lg">
                <ShoppingCart className="w-4 h-4" />
                <span>Carrito</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
