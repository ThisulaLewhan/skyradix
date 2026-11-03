import { pageMetadata, JsonLd, SITE_URL, FOUNDER_ID, ORGANIZATION_ID, WEBSITE_ID } from "@/lib/seo";

export const metadata = pageMetadata({
    title: "About Skyradix | Founded by Thisula Lewhan",
    description: "Skyradix is a Sri Lankan software company founded by Thisula Lewhan, Founder & Software Engineer. Learn about our mission, vision and the team building meaningful technology that solves real problems.",
    path: "/about",
    type: "profile",
    keywords: ["Thisula Lewhan", "Skyradix founder", "Thisula Lewhan software engineer", "About Skyradix", "Skyradix Solutions", "Software company Sri Lanka"],
});

// The About page is both the company profile and the founder's profile page
const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": ["AboutPage", "ProfilePage"],
    "@id": `${SITE_URL}/about#webpage`,
    "url": `${SITE_URL}/about`,
    "name": "About Skyradix | Founded by Thisula Lewhan",
    "isPartOf": { "@id": WEBSITE_ID },
    "about": { "@id": ORGANIZATION_ID },
    "mainEntity": { "@id": FOUNDER_ID },
};

export default function AboutLayout({ children }) {
    return (
        <>
            <JsonLd data={aboutJsonLd} />
            {children}
        </>
    );
}
