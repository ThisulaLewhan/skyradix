import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    title: "Software, Web & Mobile Development Services",
    description: "Skyradix services: custom web development, software and systems, mobile apps, ERP, SaaS platforms, UI/UX design and digital growth strategy for businesses in Sri Lanka and worldwide.",
    path: "/services",
    keywords: ["Web development services", "Mobile app development", "Custom software development", "ERP development", "SaaS development", "UI/UX design services", "Sri Lanka"],
});

export default function ServicesLayout({ children }) {
    return children;
}
