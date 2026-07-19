import { Pageheader } from "@/components/page-header";
import { HeroPattern } from "../components/hero-pattern";
import { DashboardHeader } from "../components/dashboard-header";

export function DashboardView() {
  return (
    <div className="relative">
      {" "}
      <Pageheader title="Dashboard" className="lg:hidden" />
      <HeroPattern />
      <div className="relative space-y-8 p-4 lg:p-16">
        <DashboardHeader />
      </div>
    </div>
  );
}
