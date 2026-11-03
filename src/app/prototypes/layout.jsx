import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    title: "Live Prototypes",
    description: "Explore live website prototypes built by Skyradix, including a fitness studio site and an e-commerce store, to see what we can build for your business.",
    path: "/prototypes",
});

export default function PrototypesLayout({ children }) {
    return children;
}
