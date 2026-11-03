// Hidden page: keep it out of search results
export const metadata = {
    title: "You Found It",
    robots: { index: false, follow: false },
};

export default function EasterEggLayout({ children }) {
    return children;
}
