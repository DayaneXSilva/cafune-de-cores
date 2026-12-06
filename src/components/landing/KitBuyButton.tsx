import { toast } from "sonner";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { kit, track } from "@/lib/products";

/** Botão único de compra: leva ao checkout do kit completo (Cakto). */
export function KitBuyButton({ label = "QUERO O KIT COMPLETO", className }: { label?: string; className?: string }) {
  const cls = cn(
    "group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 font-display text-sm font-semibold tracking-wide text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
    className,
  );
  if (kit.checkoutUrl) {
    return (
      <a href={kit.checkoutUrl} target="_blank" rel="noopener noreferrer" className={cls} onClick={() => track("begin_checkout", { productId: kit.id })}>
        <ShoppingBag className="h-4 w-4" aria-hidden />
        {label}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={() => toast.info("As vendas abrem em breve!")}>
      <ShoppingBag className="h-4 w-4" aria-hidden />
      {label}
      <ArrowRight className="h-4 w-4" aria-hidden />
    </button>
  );
}
