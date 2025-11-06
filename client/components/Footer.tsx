import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="container mx-auto px-4 py-12">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold text-primary mb-4">
              ZONA GAMERS
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              Tu tienda oficial de juegos digitales en Ecuador. Entrega
              instantánea, precios competitivos y atención 24/7.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 bg-card hover:bg-primary hover:text-primary-foreground rounded-lg transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2 bg-card hover:bg-primary hover:text-primary-foreground rounded-lg transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2 bg-card hover:bg-primary hover:text-primary-foreground rounded-lg transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2 bg-card hover:bg-primary hover:text-primary-foreground rounded-lg transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Productos */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Productos</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Juegos PC
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  PlayStation
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Xbox
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Nintendo
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Tarjetas Gift
                </a>
              </li>
            </ul>
          </div>

          {/* Soporte */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Soporte</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Centro de Ayuda
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Estado del Pedido
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Devoluciones
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Contacto
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Chat en Vivo
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Términos de Servicio
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Política de Cookies
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Aviso Legal
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Payment methods and selectors */}
        <div className="border-t border-border pt-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Payment methods */}
            <div>
              <h4 className="font-bold text-foreground mb-4">
                Métodos de Pago
              </h4>
              <div className="flex flex-wrap gap-3">
                <div className="px-3 py-1.5 bg-card rounded text-xs text-muted-foreground border border-border">
                  Visa
                </div>
                <div className="px-3 py-1.5 bg-card rounded text-xs text-muted-foreground border border-border">
                  MasterCard
                </div>
                <div className="px-3 py-1.5 bg-card rounded text-xs text-muted-foreground border border-border">
                  PayPal
                </div>
                <div className="px-3 py-1.5 bg-card rounded text-xs text-muted-foreground border border-border">
                  Transferencia
                </div>
                <div className="px-3 py-1.5 bg-card rounded text-xs text-muted-foreground border border-border">
                  Cripto
                </div>
              </div>
            </div>

            {/* Currency selector */}
            <div>
              <h4 className="font-bold text-foreground mb-4">Moneda</h4>
              <select className="w-full bg-card border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-primary">
                <option>USD - Dólar</option>
                <option>EUR - Euro</option>
                <option>UYU - Peso Uruguayo</option>
              </select>
            </div>

            {/* Country selector */}
            <div>
              <h4 className="font-bold text-foreground mb-4">País</h4>
              <select className="w-full bg-card border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-primary">
                <option>Ecuador</option>
                <option>Perú</option>
                <option>Colombia</option>
                <option>Chile</option>
                <option>Argentina</option>
              </select>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2024 Zona Gamers Ecuador. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-muted-foreground text-sm">
            <a href="#" className="hover:text-primary transition-colors">
              Política de Privacidad
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Términos de Uso
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
