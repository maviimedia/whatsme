import WelcomeScreen from "@/components/app/WelcomeScreen";

export const metadata = {
  title: "WhatsMe — Welcome",
  robots: { index: false, follow: false },
};

export default function WelcomePage() {
  return <WelcomeScreen />;
}
