import { Clock, MapPin, MessageCircle, Search } from 'lucide-react';
import {
  memo,
  useCallback,
  useDeferredValue,
  useMemo,
  useState,
} from 'react';
import {
  DEFAULT_CATEGORIES,
  DEFAULT_PIZZERIA_SETTINGS,
  DEFAULT_PRODUCTS,
  HERO_DEFAULT_IMAGE,
} from '../config/pizzeriaDefaults.ts';
import type { Product } from '../types/menu.ts';
import { formatBRL, normalizeWhatsappDigits } from '../utils/formatters.ts';
import { MenuImage } from './MenuImage.tsx';
import { ProductModal } from './ProductModal.tsx';

interface ProductCardProps {
  product: Product;
  isAboveFold: boolean;
  onSelect: (product: Product) => void;
}

const ProductCard = memo(function ProductCard({
  product,
  isAboveFold,
  onSelect,
}: ProductCardProps) {
  const sizes = product.sizes;

  return (
    <article className="group bg-white border border-[#EBE3D5] rounded-2xl overflow-hidden flex flex-col shadow-[0_1px_3px_rgba(26,21,18,0.03)] transition-transform duration-150 md:hover:-translate-y-0.5 md:hover:shadow-md">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="text-left flex-1 flex flex-col focus-visible:outline-2 focus-visible:outline-[#C43121]"
      >
        <div className="aspect-[4/3] w-full bg-[#F3EDE3] overflow-hidden shrink-0">
          <MenuImage
            src={product.imageUrl}
            alt={product.name}
            priority={isAboveFold}
            className="w-full h-full md:transition-transform md:duration-300 md:group-hover:scale-[1.02]"
          />
        </div>

        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5 w-full">
          <div className="space-y-2">
            {product.isFeatured && (
              <span className="block text-[11px] font-semibold tracking-wide text-[#C43121]">
                Sugestão da casa
              </span>
            )}

            <h3 className="font-display text-lg sm:text-xl font-bold text-[#1A1512] group-hover:text-[#C43121] transition-colors leading-snug">
              {product.name}
            </h3>

            {product.description && (
              <p className="text-sm text-[#6E6259] line-clamp-2 leading-relaxed">
                {product.description}
              </p>
            )}
          </div>

          <div className="pt-3.5 border-t border-[#F3EDE3] space-y-1.5 w-full">
            {sizes.length <= 1 ? (
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-[#6E6259]">
                  {sizes[0]?.name || 'Valor'}
                </span>
                <span className="text-base font-bold text-[#1A1512] tabular-nums">
                  {formatBRL(sizes[0]?.priceCents ?? 0)}
                </span>
              </div>
            ) : (
              sizes.map((size, idx) => (
                <div
                  key={`${size.name}-${idx}`}
                  className="flex items-center justify-between gap-3 text-xs sm:text-sm"
                >
                  <span className="text-[#6E6259] truncate">{size.name}</span>
                  <span className="font-semibold text-[#1A1512] tabular-nums whitespace-nowrap">
                    {formatBRL(size.priceCents)}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </button>
    </article>
  );
});

export function PublicMenuPage() {
  const settings = DEFAULT_PIZZERIA_SETTINGS;
  const categories = useMemo(
    () =>
      DEFAULT_CATEGORIES.filter((c) => c.isActive).sort(
        (a, b) => a.sortOrder - b.sortOrder || a.id - b.id
      ),
    []
  );
  const products = useMemo(
    () =>
      DEFAULT_PRODUCTS.filter((p) => p.isActive).sort(
        (a, b) => a.sortOrder - b.sortOrder || a.id - b.id
      ),
    []
  );

  const [activeCategoryId, setActiveCategoryId] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearch = useDeferredValue(searchQuery);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categoryNameMap = useMemo(() => {
    const map = new Map<number, string>();
    for (const c of categories) {
      map.set(c.id, c.name);
    }
    return map;
  }, [categories]);

  const filteredProducts = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase();
    return products.filter((p) => {
      if (activeCategoryId !== 'all' && p.categoryId !== activeCategoryId) {
        return false;
      }
      if (!q) return true;
      const inName = p.name.toLowerCase().includes(q);
      const inDesc = p.description.toLowerCase().includes(q);
      const inIngredients = p.ingredients.some((ing) =>
        ing.toLowerCase().includes(q)
      );
      return inName || inDesc || inIngredients;
    });
  }, [products, activeCategoryId, deferredSearch]);

  const groupedSections = useMemo(() => {
    const targetCategories =
      activeCategoryId === 'all'
        ? categories
        : categories.filter((c) => c.id === activeCategoryId);

    return targetCategories
      .map((cat) => ({
        category: cat,
        items: filteredProducts.filter((p) => p.categoryId === cat.id),
      }))
      .filter((section) => section.items.length > 0);
  }, [categories, filteredProducts, activeCategoryId]);

  const handleSelectProduct = useCallback((product: Product) => {
    setSelectedProduct(product);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  const pizzeriaName = settings.name || 'Cardápio Digital';
  const topNavCategories = categories.slice(0, 3);

  const whatsappContactHref = useMemo(() => {
    const digits = normalizeWhatsappDigits(settings.whatsappNumber || '');
    if (digits.length < 10) return null;
    const fullDigits = digits.length <= 11 ? `55${digits}` : digits;
    return `https://wa.me/${fullDigits}`;
  }, [settings.whatsappNumber]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1A1512]">
      {/* Zone 1 - Zone 2 - Zone 3 Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#FAF7F2] border-b border-[#EBE3D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#top"
            className="font-display text-lg sm:text-2xl font-bold tracking-tight text-[#1A1512] whitespace-nowrap shrink-0"
          >
            {pizzeriaName}
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#6E6259]">
            <a
              href="#cardapio"
              className="hover:text-[#1A1512] transition-colors whitespace-nowrap shrink-0"
            >
              Cardápio
            </a>
            {topNavCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategoryId(cat.id);
                  document
                    .getElementById('cardapio')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-[#1A1512] transition-colors whitespace-nowrap shrink-0"
              >
                {cat.name}
              </button>
            ))}
          </nav>

          <div className="flex items-center shrink-0">
            {whatsappContactHref ? (
              <a
                href={whatsappContactHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[#1F7A4C] hover:bg-[#18603B] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            ) : (
              <a
                href="#cardapio"
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[#1A1512] hover:bg-[#332A24] text-white text-xs sm:text-sm font-semibold inline-flex items-center transition-colors whitespace-nowrap shrink-0"
              >
                Ver Sabores
              </a>
            )}
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Editorial Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-8 pb-8 sm:pb-10">
          <div className="relative rounded-2xl overflow-hidden bg-[#1A1512] text-white min-h-[260px] sm:min-h-[340px] lg:min-h-[380px] flex items-end">
            <img
              src={HERO_DEFAULT_IMAGE}
              alt={`Forno artesanal — ${pizzeriaName}`}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="absolute inset-0 w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#161210]/90 via-[#161210]/40 to-transparent" />

            <div className="relative z-10 p-6 sm:p-9 lg:p-11 max-w-2xl space-y-3 sm:space-y-4">
              {settings.tagline && (
                <p className="text-xs sm:text-sm font-medium text-[#E8B24D] tracking-wide">
                  {settings.tagline}
                </p>
              )}
              <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold leading-[1.12] text-white text-balance">
                {settings.heroTitle ||
                  'Pizzas artesanais assadas na hora, direto para a sua mesa.'}
              </h1>
              {settings.heroDescription && (
                <p className="text-sm sm:text-base text-[#EFE8DC] leading-relaxed max-w-xl">
                  {settings.heroDescription}
                </p>
              )}

              {(settings.openingHours || settings.address) && (
                <div className="pt-1 flex flex-wrap items-center gap-4 text-xs text-[#EFE8DC]">
                  {settings.openingHours && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#E8B24D]" />
                      <span>{settings.openingHours}</span>
                    </span>
                  )}
                  {settings.address && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#E8B24D]" />
                      <span>{settings.address}</span>
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Category Filter + Search */}
        <section
          id="cardapio"
          className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#EBE3D5]">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 md:pb-0 snap-x">
              <button
                type="button"
                onClick={() => setActiveCategoryId('all')}
                className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 snap-start ${
                  activeCategoryId === 'all'
                    ? 'bg-[#1A1512] text-white'
                    : 'text-[#6E6259] hover:bg-[#EFE8DC] hover:text-[#1A1512]'
                }`}
              >
                Todas
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategoryId(category.id)}
                  className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 snap-start ${
                    activeCategoryId === category.id
                      ? 'bg-[#1A1512] text-white'
                      : 'text-[#6E6259] hover:bg-[#EFE8DC] hover:text-[#1A1512]'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#8A7D72] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar sabor ou ingrediente..."
                aria-label="Buscar sabor ou ingrediente"
                className="w-full min-h-[42px] pl-10 pr-4 rounded-xl border border-[#EBE3D5] bg-white text-sm text-[#1A1512] placeholder:text-[#9A8E83] focus:outline-none focus:border-[#C43121]"
              />
            </div>
          </div>

          {groupedSections.length === 0 ? (
            <div className="my-12 rounded-2xl bg-white border border-[#EBE3D5] p-10 text-center space-y-2">
              <p className="font-display text-xl font-semibold text-[#1A1512]">
                Nenhum item encontrado
              </p>
              <p className="text-sm text-[#6E6259]">
                Tente buscar outro ingrediente ou selecione outra categoria acima.
              </p>
            </div>
          ) : (
            <div className="space-y-12 sm:space-y-16 pt-8 sm:pt-10">
              {groupedSections.map(({ category, items }, sectionIdx) => (
                <div key={category.id} className="perf-section space-y-5 sm:space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A1512]">
                      {category.name}
                    </h2>
                    {category.description && (
                      <p className="text-sm text-[#6E6259]">{category.description}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                    {items.map((product, itemIdx) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        isAboveFold={sectionIdx === 0 && itemIdx < 3}
                        onSelect={handleSelectProduct}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-[#EBE3D5] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6E6259]">
          <div className="space-y-1">
            <p className="font-display text-base font-bold text-[#1A1512]">
              {pizzeriaName}
            </p>
            {(settings.address || settings.openingHours) && (
              <p>
                {[settings.address, settings.openingHours]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            )}
            {settings.deliveryNote && <p>{settings.deliveryNote}</p>}
          </div>

          <span className="font-medium text-[#6E6259]">
            © {new Date().getFullYear()} {pizzeriaName}
          </span>
        </div>
      </footer>

      <ProductModal
        product={selectedProduct}
        categoryName={
          selectedProduct ? categoryNameMap.get(selectedProduct.categoryId) || '' : ''
        }
        onClose={handleCloseModal}
      />
    </div>
  );
}
