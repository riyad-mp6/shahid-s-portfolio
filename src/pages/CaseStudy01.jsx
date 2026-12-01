import CaseHeader from "@/components/portfolio/caseStudy/CaseHeader";
import AdsStory from "@/components/portfolio/caseStudy/AdsStory";
import Ads3D from "@/components/portfolio/caseStudy/Ads3D";
import Footer from "@/components/portfolio/Footer";
import UpButton from "@/components/portfolio/UpButton";

const SCREENSHOTS = [
  { src: "/image/combat/Screenshot32646.png" },
  { src: "/image/combat/Screenshot35353.png" },
  { src: "/image/combat/Screenshot53538.png" },
];

const HERO = {
  value: "516.39%",
  label: "Account ROAS, full period",
  sub: "A$630,000+ conversion value",
};

const JOURNEY = [
  { label: "Monthly revenue", from: "$8K-12K", to: "$42K-46K+" },
  { label: "ROAS", from: "3%", to: "500–600%+" },
];

const STATS = [
  { value: "4,090+", label: "Total purchases" },
  { value: "300+", label: "Monthly purchases" },
  { value: "151,000+", label: "Clicks" },
  { value: "3,000,000+", label: "Impressions" },
  { value: "A$134,000+", label: "Managed spend" },
  { value: "700–800%", label: "Branded Search ROAS" },
];

const STEPS = [
  "Restructured campaign architecture",
  "Segmented top products",
  "Scaled budgets against proven ROAS",
];

export default function CaseStudy01() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <CaseHeader />
      <main>
        <AdsStory
          title="Google Ads Management — 516% ROAS | $630K Revenue"
          intro="Managing Google Ads for an established Australian combat sports retailer (boxing, Muay Thai, BJJ) with 20,000+ products. When we took over, only branded and non-branded Search was running."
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