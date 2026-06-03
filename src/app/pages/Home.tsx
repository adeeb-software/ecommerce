import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../shared/components/ui/button";
import { Gem, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import {
  getProducts,
  type ProductsResposne,
} from "@/features/products/api/products";
import { useCart } from "@/features/cart/context/CartContext";
import { useTranslation } from "react-i18next";
import { ProductImage } from "@/shared/components/products/product-image";

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isInView };
}

function HeroSection() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setMounted(true), 80);
    return () => window.clearTimeout(timer);
  }, []);

  const handleExploreClick = () => {
    const featured = document.getElementById("featured-products");
    if (featured) {
      featured.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate("/products");
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary/10 to-background dark:from-primary dark:via-primary/90 dark:to-primary/95">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(244,220,186,0.55),_transparent_55%)] dark:bg-[radial-gradient(circle_at_top,_rgba(148,119,80,0.55),_transparent_55%)]" />
        <div
          className="absolute inset-y-0 right-0 hidden w-1/2 bg-cover bg-center opacity-60 mix-blend-multiply md:block lg:opacity-80"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1516637090014-cb1ab0d08fc7?auto=format&fit=crop&w=1200&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 md:flex-row md:items-stretch md:py-24 lg:px-8 lg:py-28">
        <div
          className={`flex-1 space-y-6 text-center md:text-start transition-all duration-700 ease-out ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-secondary/10 px-4 py-1 text-xs font-medium tracking-wide text-secondary shadow-sm backdrop-blur-sm dark:border-secondary/60 dark:bg-secondary/20 dark:text-secondary-foreground">
            <Sparkles className="h-3.5 w-3.5 text-secondary" />
            {t("home.hero.badge")}
          </p>

          <h1 className="text-balance text-3xl font-semibold leading-snug tracking-tight text-primary sm:text-4xl md:text-5xl lg:text-6xl dark:text-primary-foreground">
            {t("home.hero.title.part1")}{" "}
            <span className="mx-2 bg-gradient-to-r from-secondary via-primary to-secondary bg-clip-text text-transparent">
              {t("home.hero.title.part2")}
            </span>
            {t("home.hero.title.part3")}
          </h1>

          <p className="mx-auto max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg">
            {t("home.hero.description")}
          </p>

          <div className="flex flex-col items-center gap-4 pt-2 sm:flex-row sm:justify-start">
            <Button
              size="lg"
              className="group relative h-11 rounded-full bg-gradient-to-r from-secondary via-primary to-secondary px-8 text-sm font-semibold tracking-wide text-primary-foreground shadow-[0_18px_45px_rgba(15,61,62,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_55px_rgba(15,61,62,0.6)] focus-visible:ring-secondary/60"
              onClick={handleExploreClick}
            >
              <span className="relative flex items-center gap-2">
                {t("home.hero.cta")}
                <Sparkles className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <span className="pointer-events-none absolute inset-[1px] rounded-full border border-secondary/40 bg-gradient-to-r from-background via-background/40 to-transparent opacity-70 mix-blend-soft-light dark:from-foreground/10" />
            </Button>

            <div className="flex flex-col items-center gap-1 text-[11px] text-muted-foreground sm:text-xs md:items-start">
              <span>{t("home.hero.shipping")}</span>
              <span className="inline-flex items-center gap-1 text-primary dark:text-secondary">
                <ShieldCheck className="h-3.5 w-3.5" />
                {t("home.hero.guarantee")}
              </span>
            </div>
          </div>
        </div>

        {/* /*<div
          className={`flex w-full max-w-md flex-1 justify-center md:justify-end transition-all duration-700 ease-out delay-150 ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
         >
          <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl border border-secondary/40 bg-gradient-to-br from-background via-secondary/10 to-background shadow-[0_18px_45px_rgba(15,61,62,0.25)] backdrop-blur-md dark:border-secondary/60 dark:from-primary dark:via-primary/90 dark:to-primary/95">
            <div
              className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1520962922320-2038eebab146?auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center mix-blend-multiply"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/70 to-transparent" />

            <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
              <div className="flex items-center justify-between text-xs text-secondary/90">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/70 px-3 py-1 backdrop-blur-sm">
                  <Gem className="h-3.5 w-3.5 text-secondary" />
                  إصدار حصري محدود
                </span>
                <span className="rounded-full bg-primary/60 px-3 py-1 text-primary-foreground">
                  لكلّ امرأة حكاية
                </span>
              </div>

              <div className="space-y-3 text-primary-foreground">
                <p className="text-sm uppercase tracking-[0.25em] text-secondary/90">
                  تفاصيل تصنع لحظتك
                </p>
                <p className="text-balance text-sm text-primary-foreground/90">
                  اختاري ما يشبه ضوء روحك من الألماس والذهب البرازيلي
                  والإكسسوارات الناعمة، ليبقى بريقك حاضراً حتى في أبسط الأيام.
                </p>
              </div>
            </div>
          </div>
        </div>*/}
      </div>
    </section>
  );
}

interface FeaturedProductsSectionProps {
  products: ProductsResposne[] | null;
  loading: boolean;
  error: string | null;
  onNavigateToProducts: () => void;
}

function FeaturedProductsSection({
  products,
  loading,
  error,
  onNavigateToProducts,
}: FeaturedProductsSectionProps) {
  const { t } = useTranslation();
  const { ref, isInView } = useInView(0.15);
  const { addToCart } = useCart();

  return (
    <section
      id="featured-products"
      ref={ref}
      className="bg-gradient-to-b from-background via-secondary/5 to-background py-10 sm:py-14 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={`mx-auto max-w-3xl text-center transition-all duration-700 ease-out ${
            isInView ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          <p className="mb-2 text-xs font-semibold tracking-[0.3em] text-secondary/90">
            {t("home.featured.subtitle")}
          </p>
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-primary sm:text-3xl md:text-4xl dark:text-primary-foreground">
            {t("home.featured.title")}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t("home.featured.description")}
          </p>
        </div>

        <div className="mt-8 md:mt-10">
          {loading && (
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-3 rounded-full border border-secondary/40 bg-background px-4 py-2 text-xs text-muted-foreground shadow-sm backdrop-blur-sm dark:border-secondary/60 dark:bg-card dark:text-card-foreground">
                <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
                {t("home.featured.loading")}
              </div>
            </div>
          )}

          {error && !loading && (
            <div className="flex justify-center">
              <p className="rounded-full border border-secondary/40 bg-secondary/10 px-4 py-2 text-xs text-secondary shadow-sm dark:border-secondary/60 dark:bg-secondary/20 dark:text-secondary-foreground">
                {t("home.featured.error")}
              </p>
            </div>
          )}

          {!loading && !error && products && products.length > 0 && (
            <div
              className={`grid gap-6 pt-2 sm:grid-cols-2 lg:grid-cols-5 ${
                isInView ? "opacity-100" : "opacity-0"
              } transition-opacity duration-700 ease-out delay-75`}
            >
              {products.map((product, index) => (
                <article
                  key={product.id}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-secondary/40 bg-background p-4 shadow-[0_12px_35px_rgba(15,61,62,0.08)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-secondary/70 hover:shadow-[0_22px_55px_rgba(15,61,62,0.22)] dark:border-secondary/60 dark:bg-primary/80 dark:hover:border-secondary"
                  style={{
                    transitionDelay: isInView ? `${index * 70}ms` : "0ms",
                  }}
                >
                  <ProductImage
                    product={product}
                    alt={product.name}
                    className="-mx-4 -mt-4 mb-3 aspect-[4/3] w-[calc(100%+2rem)] rounded-t-2xl"
                  />

                  <div className="flex items-center justify-between text-[11px] text-secondary/90 dark:text-secondary/90">
                    <span className="inline-flex items-center gap-1 rounded-full bg-secondary/10 px-2.5 py-1 text-[10px] font-medium shadow-sm dark:bg-secondary/20">
                      <Sparkles className="h-3 w-3" />
                      {t("home.featured.selected")}
                    </span>
                    <span className="rounded-full bg-background px-2.5 py-1 text-[10px] font-medium text-muted-foreground shadow-sm dark:bg-card dark:text-card-foreground">
                      {product.categoryId === 1
                        ? t("home.featured.category.diamond")
                        : product.categoryId === 2
                          ? t("home.featured.category.gold")
                          : t("home.featured.category.accessories")}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="line-clamp-1 text-sm font-semibold tracking-tight text-primary md:text-base dark:text-primary-foreground">
                      {product.name}
                    </h3>
                    <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-sm font-semibold text-secondary md:text-base dark:text-secondary">
                      {product.price.toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                        maximumFractionDigits: 0,
                      })}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-col gap-2">
                    <Button
                      className="h-9 rounded-full bg-primary text-xs font-semibold tracking-wide text-primary-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md dark:bg-secondary dark:text-secondary-foreground dark:hover:bg-secondary/90"
                      onClick={() => addToCart(product)}
                    >
                      {t("home.featured.addToCart")}
                    </Button>
                    <button
                      type="button"
                      onClick={onNavigateToProducts}
                      className="inline-flex items-center justify-center gap-1 rounded-full bg-transparent px-2 text-[11px] font-medium text-secondary underline-offset-4 transition-colors hover:text-primary dark:text-secondary dark:hover:text-secondary/80"
                    >
                      {t("home.featured.viewMore")}
                    </button>
                  </div>

                  <div className="pointer-events-none absolute -right-4 -top-4 h-14 w-14 rounded-full border border-secondary/50 bg-gradient-to-br from-secondary/20 via-background to-transparent opacity-70 blur-[1px] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 dark:border-secondary/60 dark:from-secondary/30 dark:via-primary/80" />
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            variant="outline"
            className="group inline-flex items-center gap-2 rounded-full border-secondary/70 bg-background px-6 text-xs font-semibold tracking-wide text-secondary shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-secondary hover:bg-secondary/10 hover:shadow-md dark:border-secondary dark:bg-primary/80 dark:text-secondary-foreground dark:hover:bg-primary"
            onClick={onNavigateToProducts}
          >
            {t("home.featured.viewAll")}
            <Gem className="h-4 w-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" />
          </Button>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
  const { t } = useTranslation();
  const { ref, isInView } = useInView(0.2);

  const features = [
    {
      icon: Gem,
      titleKey: "home.why.feature1.title",
      descriptionKey: "home.why.feature1.description",
    },
    {
      icon: HeartHandshake,
      titleKey: "home.why.feature2.title",
      descriptionKey: "home.why.feature2.description",
    },
    {
      icon: ShieldCheck,
      titleKey: "home.why.feature3.title",
      descriptionKey: "home.why.feature3.description",
    },
    {
      icon: Sparkles,
      titleKey: "home.why.feature4.title",
      descriptionKey: "home.why.feature4.description",
    },
  ];

  return (
    <section
      ref={ref}
      className="border-t border-secondary/40 bg-background/80 py-12 sm:py-16 md:py-20 dark:border-primary"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={`mx-auto max-w-3xl text-center transition-all duration-700 ease-out ${
            isInView ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          <p className="mb-2 text-xs font-semibold tracking-[0.3em] text-secondary/90">
            {t("home.why.subtitle")}
          </p>
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-primary sm:text-3xl md:text-4xl dark:text-primary-foreground">
            {t("home.why.title")}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t("home.why.description")}
          </p>
        </div>

        <div
          className={`mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 ${
            isInView ? "opacity-100" : "opacity-0"
          } transition-opacity duration-700 ease-out delay-75`}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.titleKey}
                className="group relative flex h-full flex-col rounded-2xl border border-secondary/40 bg-background p-5 shadow-[0_10px_30px_rgba(15,61,62,0.10)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-secondary/70 hover:bg-secondary/5 hover:shadow-[0_20px_45px_rgba(15,61,62,0.20)] dark:border-secondary/60 dark:bg-primary/80 dark:hover:border-secondary"
                style={{
                  transitionDelay: isInView ? `${index * 80}ms` : "0ms",
                }}
              >
                <div className="mb-4">
                  <div className="inline-flex items-center justify-center rounded-full border border-secondary/50 bg-gradient-to-br from-secondary/20 via-background to-secondary/10 p-2.5 text-secondary shadow-sm dark:border-secondary/60 dark:from-secondary/30 dark:via-primary/80 dark:to-secondary/20 dark:text-secondary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="text-sm font-semibold tracking-tight text-primary md:text-base dark:text-primary-foreground">
                  {t(feature.titleKey)}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {t(feature.descriptionKey)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [products, setProducts] = useState<ProductsResposne[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await getProducts();
        setProducts(data.slice(0, 5));
      } catch {
        setError("failed");
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  const handleNavigateToProducts = () => {
    navigate("/products");
  };

  return (
    <main className="flex min-h-[80vh] flex-col bg-background">
      <HeroSection />
      <FeaturedProductsSection
        products={products}
        loading={loading}
        error={error}
        onNavigateToProducts={handleNavigateToProducts}
      />
      <WhyChooseUsSection />
    </main>
  );
}
