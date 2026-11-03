// Shared SEO constants and helpers used by route metadata and JSON-LD.

export const SITE_URL = "https://skyradix.com";
export const SITE_NAME = "Skyradix";
export const DEFAULT_OG_IMAGE = {
    url: "/images/main-logo.png",
    width: 1200,
    height: 630,
    alt: "Skyradix - Software, Web & Mobile Development Company",
};

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const FOUNDER_ID = `${SITE_URL}/about#thisula-lewhan`;

export const FOUNDER = {
    name: "Thisula Lewhan",
    givenName: "Thisula",
    familyName: "Lewhan",
    jobTitle: "Founder & Software Engineer",
    url: `${SITE_URL}/about`,
    sameAs: ["https://github.com/ThisulaLewhan"],
};

export const ORGANIZATION_SAME_AS = [
    "https://www.linkedin.com/company/skyradix/",
    "https://www.instagram.com/skyradix_",
    "https://www.facebook.com/share/187FdwH5w9/",
];

// Builds per-page metadata so each page gets its own canonical URL,
// Open Graph and Twitter card instead of inheriting the home page values.
export function pageMetadata({ title, description, path, keywords, image = DEFAULT_OG_IMAGE, type = "website" }) {
    const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
    // Titles that already contain the brand skip the "%s | Skyradix" template
    const hasBrand = title?.includes(SITE_NAME);
    const fullTitle = title ? (hasBrand ? title : `${title} | ${SITE_NAME}`) : undefined;

    return {
        ...(title && { title: hasBrand ? { absolute: title } : title }),
        description,
        ...(keywords && { keywords }),
        alternates: { canonical: path },
        openGraph: {
            title: fullTitle,
            description,
            url,
            siteName: SITE_NAME,
            locale: "en_US",
            type,
            images: [image],
        },
        twitter: {
            card: "summary_large_image",
            site: "@skyradix",
            title: fullTitle,
            description,
            images: [image.url],
        },
    };
}

// Renders a JSON-LD script tag. `<` is escaped so content can never close the script element.
export function JsonLd({ data }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
    );
}
