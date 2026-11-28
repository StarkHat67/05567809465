import { X } from 'lucide-react';
import { memo, useEffect } from 'react';
import type { Product } from '../types/menu.ts';
import { formatBRL } from '../utils/formatters.ts';
import { MenuImage } from './MenuImage.tsx';

interface ProductModalProps {
  product: Product | null;
  categoryName: string;
  onClose: () => void;
}

export const ProductModal = memo(function ProductModal({
  product,
  categoryName,
  onClose,
}: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const sizes =
    product.sizes.length > 0
      ? product.sizes
      : [{ name: 'Padrão', priceCents: 0, sortOrder: 1 }];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1A1512]/65 p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="w-full sm:max-w-xl bg-[#FAF7F2] text-[#1A1512] rounded-t-3xl sm:rounded-2xl shadow-xl border border-[#E6DDD0] overflow-hidden max-h-[92dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden pt-3 pb-1 flex justify-center shrink-0">
          <div className="w-10 h-1.5 rounded-full bg-[#D8CBB8]" />
        </div>

        <div className="relative aspect-[16/10] w-full bg-[#F2ECE1] shrink-0 overflow-hidden">
          <MenuImage
            src={product.imageUrl}
            alt={product.name}
            priority
            className="w-full h-full"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do produto"
            className="absolute top-3 right-3 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-[#1A1512]/80 text-white hover:bg-[#1A1512] transition-colors focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto overscroll-contain space-y-5 flex-1">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#675B52] mb-1.5">
              <span>{categoryName}</span>
              {product.isFeatured && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#C43121]">Destaque da casa</span>
                </>
              )}
            </div>
            <h2
              id="product-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1A1512] leading-tight"
            >
              {product.name}
            </h2>
            {product.description && (
              <p className="mt-2 text-sm sm:text-base text-[#675B52] leading-relaxed">
                {product.description}
              </p>
            )}
          </div>

          {product.ingredients.length > 0 && (
            <div className="pt-3 border-t border-[#E6DDD0]">
              <h3 className="font-sans text-xs font-semibold tracking-wide text-[#675B52] mb-2">
                Ingredientes
              </h3>
              <p className="text-sm text-[#1A1512] leading-relaxed">
                {product.ingredients.join(' · ')}
              </p>
            </div>
          )}

          <div className="pt-3 border-t border-[#E6DDD0]">
            <h3 className="font-sans text-xs font-semibold tracking-wide text-[#675B52] mb-3">
              Tamanhos e valores
            </h3>
            <div className="divide-y divide-[#E6DDD0] rounded-xl border border-[#E6DDD0] bg-white overflow-hidden">
              {sizes.map((size, idx) => (
                <div
                  key={`${size.name}-${idx}`}
                  className="px-4 py-3 flex items-center justify-between gap-4"
                >
                  <span className="text-sm font-medium text-[#1A1512]">
                    {size.name}
                  </span>
                  <span className="text-sm font-bold text-[#1A1512] tabular-nums whitespace-nowrap">
                    {formatBRL(size.priceCents)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-5 bg-white border-t border-[#E6DDD0] shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-[#1A1512] hover:bg-[#332A24] text-white font-semibold text-sm transition-colors"
          >
            Voltar ao Cardápio
          </button>
        </div>
      </div>
    </div>
  );
});
