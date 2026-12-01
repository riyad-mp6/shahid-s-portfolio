import CaseHeader from "@/components/portfolio/caseStudy/CaseHeader";
import AdsStory from "@/components/portfolio/caseStudy/AdsStory";
import Ads3D from "@/components/portfolio/caseStudy/Ads3D";
import Footer from "@/components/portfolio/Footer";
import UpButton from "@/components/portfolio/UpButton";

// Add later, e.g. "/image/taxi/google1.png"
const SCREENSHOTS = [
  { src: "/image/taxi/Screenshot1355.png" },
  { src: "/image/taxi/Screenshot21646.png" },
  { src: "/image/taxi/Screenshot2157645.png" },
];


const HERO = {
  value: "12.8K",
  label: "Leads generated, Mar – Aug 2026",
  sub: "£5.05 cost per lead",
};

const JOURNEY = [
  { label: "Avg CPC", from: "£7-8", to: "£3.06" },
  { label: "Cost per lead", from: "£12-15", to: "£5.05" },
];

const STATS = [
  { value: "£64.4K", label: "Total ad spend" },
  { value: "21K", label: "Clicks" },
  { value: "10.30%", label: "Conversion rate" },
  { value: "54.71%", label: "Impression share" },
  { value: "£3.06", label: "Avg CPC" },
  { value: "4", label: "Campaigns (scaled from 2)" },
];

const STEPS = [
  "Researched competitors and the market",
  "Launched 2 lead-generation campaigns for high-intent users",
  "Optimised daily: bids, audiences, ad creatives",
  "Scaled to 4 campaigns as performance improved",
];

export default function CaseStudy02() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <CaseHeader />
      <main>
        <AdsStory
          badge="Google Ads · Lead Generation"
          title="Taxi & Airport Transfer Service — 12.8K Leads at £5.05"
          intro="The client had never run Google Ads and struggled to get leads. We built the strategy from scratch, starting with 2 campaigns and scaling to 4, keeping CPC low and conversion high despite tough competition."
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