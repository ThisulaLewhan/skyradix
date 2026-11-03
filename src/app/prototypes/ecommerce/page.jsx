import EcommerceApp from "./EcommerceApp";

export const metadata = {
    title: { absolute: "TechNest Store | Demo" },
    description: "High-fidelity e-commerce prototype for TechNest",
    robots: { index: false, follow: false },
    alternates: { canonical: "/prototypes/ecommerce" },
};

export default function EcommercePrototypePage() {
    return <EcommerceApp />;
}
