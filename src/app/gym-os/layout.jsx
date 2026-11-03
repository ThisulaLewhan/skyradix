import { pageMetadata, JsonLd, SITE_URL, ORGANIZATION_ID } from "@/lib/seo";

const DESCRIPTION = "Gym OS by Skyradix is a purpose-built gym management system. Manage members, track payments, log PT sessions, broadcast SMS, and control door access hardware from a single dashboard.";

export const metadata = pageMetadata({
    title: "Gym OS: Gym Management Software by Skyradix",
    description: DESCRIPTION,
    path: "/gym-os",
    keywords: [
        "Gym OS", "Gym Management Software", "Gym Management System", "Skyradix",
        "Member Management", "PT Tracker", "Door Access Control", "SMS Broadcast",
        "Fitness Business Software", "Gym Dashboard", "Gym software Sri Lanka"
    ],
    image: {
        url: "/images/gym-os-screenshot.png",
        width: 1280,
        height: 720,
        alt: "Gym OS dashboard by Skyradix",
    },
});

const gymOsJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/gym-os#software`,
    "name": "Gym OS",
    "url": `${SITE_URL}/gym-os`,
    "description": DESCRIPTION,
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "image": `${SITE_URL}/images/gym-os-screenshot.png`,
    "publisher": { "@id": ORGANIZATION_ID },
    "author": { "@id": ORGANIZATION_ID },
};

export default function GymOSLayout({ children }) {
    return (
        <>
            <JsonLd data={gymOsJsonLd} />
            <style>{`
                ::-webkit-scrollbar-thumb {
                    background: #4f46e5;
                    border-radius: 4px;
                }
                ::-webkit-scrollbar-thumb:hover {
                    background: #6366f1;
                }
            `}</style>
            {children}
        </>
    );
}
