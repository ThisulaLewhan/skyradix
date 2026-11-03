import ProductPurchaseApp from "./ProductPurchaseApp";

export const metadata = {
    title: { absolute: "TechNest Store | Product Demo" },
    description: "High-fidelity e-commerce product checkout prototype for TechNest",
    robots: { index: false, follow: false },
    alternates: { canonical: "/prototypes/ecommerce/product" },
};

export default function ProductPrototypePage() {
    return <ProductPurchaseApp />;
}
