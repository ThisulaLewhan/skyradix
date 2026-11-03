import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    title: "Terms & Conditions",
    description: "Read the Terms & Conditions for using Skyradix's services, website, and digital products.",
    path: "/terms",
});

export default function TermsLayout({ children }) {
    return children;
}
