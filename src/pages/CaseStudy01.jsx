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
  label: "Account ROAS across the full period",
  sub: "A$630,000+ conversion value tracked",
};

const JOURNEY = [
  { label: "Monthly revenue", from: "$8K-12K", to: "$42K-46K+" },
  { label: "Ad spend efficiency (ROAS)", from: "3%", to: "500–600%+" },
];

const GROUPS = [
  {
    title: "Revenue",
    items: [
      { label: "Conversion value tracked", value: "A$630,000+" },
      { label: "Lifetime conversion value", value: "A$1,312,521+" },
      { label: "Monthly purchases", value: "300+" },
    ],
  },
  {
    title: "Scale",
    items: [
      { label: "Total purchases", value: "4,090+" },
      { label: "Clicks driven", value: "151,000+" },
      { label: "Impressions", value: "3,000,000+" },
      { label: "Managed spend", value: "A$134,000+" },
    ],
  },
  {
    title: "Efficiency",
    items: [
      { label: "Account ROAS", value: "516.39%" },
      { label: "Sustained ROAS", value: "500–600%+" },
      { label: "Branded Search ROAS", value: "700–800%" },
    ],
  },
];

const CAMPAIGNS = [
  "Performance Max · top 20% products",
  "Performance Max · overall catalogue",
  "Search Branded",
  "Non-Branded Search",
  "Shopping",
  "Retargeting",
];

const STEPS = [
  "Restructured campaign architecture",
  "Implemented top-product segmentation",
  "Scaled budgets incrementally against proven ROAS targets",
];

export default function CaseStudy01() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <CaseHeader />
      <main>
        <AdsStory
          title="Google Ads Management — 516% ROAS | $630K Revenue"
          intro="Managing Google Ads for an established Australian combat sports e-commerce retailer specialising in boxing, Muay Thai, and BJJ — stocking 20,000+ products across leading fight gear brands."
          hero={HERO}
          startingPoint="When I took over this account, only branded and non-branded Search campaigns were running with a 3% ROAS, generating $8K-12K/month in sales on $4K–7K ad spend."
          journey={JOURNEY}
          groups={GROUPS}
          campaigns={CAMPAIGNS}
          cadence="All running simultaneously with weekly optimisation cadence."
          steps={STEPS}
          growth="Growth was achieved through continuous daily and weekly optimisations — restructuring campaign architecture, implementing top-product segmentation, and scaling budgets incrementally against proven ROAS targets that compound results month over month."
        />
        <Ads3D images={SCREENSHOTS} />
      </main>
      <Footer />
      <UpButton />
    </div>
  );
}