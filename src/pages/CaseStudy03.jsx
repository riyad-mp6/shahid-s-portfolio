import CaseHeader from "@/components/portfolio/caseStudy/CaseHeader";
import AdsStory from "@/components/portfolio/caseStudy/AdsStory";
import Ads3D from "@/components/portfolio/caseStudy/Ads3D";
import Footer from "@/components/portfolio/Footer";
import UpButton from "@/components/portfolio/UpButton";

// Add later, e.g. "/image/clothing/google1.png"
const SCREENSHOTS = [
  { src: "/image/clothing/Screenshot101119.png" },
  { src: "/image/clothing/Screenshot101146.png" },
  { src: "/image/clothing/Screenshot101134.png" },
];


const HERO = {
  value: "20x",
  label: "ROAS on a $40K ad spend",
  sub: "$790K+ in revenue",
};

const JOURNEY = [
  { label: "Ad spend", from: "$40K", to: "$790K+ revenue" },
];

const STATS = [
  { value: "$40K", label: "Ad spend" },
  { value: "$790K+", label: "Revenue" },
  { value: "~20x", label: "ROAS" },
];

const STEPS = [
  "Hyper-targeted audience research",
  "High-converting ad creatives",
  "A/B testing and audience segmentation",
  "Continuous performance monitoring and optimisation",
];

export default function CaseStudy03() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <CaseHeader />
      <main>
        <AdsStory
          badge="Paid Ads · E-commerce"
          title="$40K Spent → $790K Revenue — E-Commerce Clothing Brand"
          intro="We built campaigns for an e-commerce clothing brand to maximise conversions while scaling profitably, turning ad spend into revenue with steady returning customers."
          hero={HERO}
          journey={JOURNEY}
          stats={STATS}
          steps={STEPS}
        />
        <Ads3D images={SCREENSHOTS} />
      </main>
      <Footer />
      <UpButton />
    </div>
  );
}