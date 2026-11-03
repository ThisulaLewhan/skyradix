import FitnessApp from "./FitnessApp";

export const metadata = {
    title: { absolute: "Vanguard Fitness | Demo" },
    description: "A prototype fitness portfolio site by Skyradix Solutions. Not a real business.",
    robots: { index: false, follow: false },
    alternates: { canonical: "/prototypes/fitness" },
};

export default function FitnessPage() {
    return <FitnessApp />;
}
