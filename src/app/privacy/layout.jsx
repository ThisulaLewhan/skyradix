import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    title: "Privacy Policy",
    description: "Skyradix Privacy Policy. Learn how we collect, use, and protect your information.",
    path: "/privacy",
});

export default function PrivacyLayout({ children }) {
    return children;
}
