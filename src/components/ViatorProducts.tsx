import Image from "next/image";
import { affiliateProductUrl, formatPrice, type ViatorProduct } from "@/lib/viator-catalog";

const ALLOWED = new Set([
  "media.tacdn.com",
  "media-cdn.tripadvisor.com",
  "hare-media-cdn.tripadvisor.com",
  "dynamic-media-cdn.tripadvisor.com",
  "media.viator.com",
]);

function safeImage(url: string | undefined): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && ALLOWED.has(parsed.hostname);
  } catch {
    return false;
  }
}

export function ViatorProducts({ products }: { products: ViatorProduct[] }) {
  if (products.length === 0) return null;
  return (
    <section className="viator-block" aria-labelledby="viator-products-heading">
      <div className="section-head">
        <h2 id="viator-products-heading">Tours and transfers</h2>
        <p>
          Live Viator products for this port. Prices and ratings change. Book anything that leaves
          the port area for the day before you sail, not the morning the ship boards.
        </p>
      </div>
      <ul className="product-grid">
        {products.map((product) => {
          const price = formatPrice(product.priceFrom, product.currency || "USD");
          const showImage = product.image && safeImage(product.image.url);
          return (
            <li key={product.productCode}>
              <article className="product-card">
                {showImage && product.image ? (
                  <Image
                    src={product.image.url}
                    alt={product.image.alt || product.title}
                    width={product.image.width || 720}
                    height={product.image.height || 480}
                    sizes="(max-width: 700px) 100vw, 340px"
                    className="product-photo"
                  />
                ) : null}
                <div className="product-body">
                  <h3>{product.title}</h3>
                  <p className="product-meta">
                    {typeof product.rating === "number" ? (
                      <span>{product.rating.toFixed(1)} stars</span>
                    ) : null}
                    {product.reviewCount ? <span>{product.reviewCount.toLocaleString()} reviews</span> : null}
                    {product.durationLabel ? <span>{product.durationLabel}</span> : null}
                    {price ? <span>From {price}</span> : null}
                  </p>
                  {product.description ? <p>{product.description}</p> : null}
                  <a
                    className="button"
                    href={affiliateProductUrl(product.productUrl)}
                    rel="sponsored noopener noreferrer"
                  >
                    View on Viator
                  </a>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
      <p className="fine">Affiliate links. Viator sets the price. Confirm the return time against your boarding window.</p>
    </section>
  );
}
