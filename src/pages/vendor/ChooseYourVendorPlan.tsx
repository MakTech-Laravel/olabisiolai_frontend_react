import { useSearchParams } from "react-router-dom";

import { ChoosePlanHeader } from "@/components/sections/vendor/chooseYourPlan/ChoosePlanHeader";
import { PlanComparisonTable } from "@/components/sections/vendor/chooseYourPlan/PlanComparisonTable";
import { PlanFaq } from "@/components/sections/vendor/chooseYourPlan/PlanFaq";
import { PlanFooterCta } from "@/components/sections/vendor/chooseYourPlan/PlanFooterCta";
import { PlanPricingCards } from "@/components/sections/vendor/chooseYourPlan/PlanPricingCards";
import { PlanPromoBanner } from "@/components/sections/vendor/chooseYourPlan/PlanPromoBanner";

export default function ChooseYourVendorPlan() {
    const [searchParams] = useSearchParams();
    const signupMode = searchParams.get("signup") === "1";

    return (
        <div className="container mx-auto p-2 md:p-4">
            <div className="mx-auto max-w-5xl space-y-12 text-foreground md:space-y-16">
                <ChoosePlanHeader signupMode={signupMode} />
                <PlanPricingCards signupMode={signupMode} />
                <PlanComparisonTable />
                <PlanPromoBanner />
                <PlanFaq />
                <PlanFooterCta />
            </div>
        </div>
    );
}
