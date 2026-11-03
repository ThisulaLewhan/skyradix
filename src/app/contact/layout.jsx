import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    title: "Contact Us",
    description: "Contact Skyradix, a software development company in Colombo, Sri Lanka. Call or WhatsApp 070 270 8220 or email skyradixsolutions@gmail.com to start your web, mobile or software project.",
    path: "/contact",
});

export default function ContactLayout({ children }) {
    return children;
}
