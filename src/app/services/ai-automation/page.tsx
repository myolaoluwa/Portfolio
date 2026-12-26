import { ServicePage } from "@/components/service-page";
import { serviceOffers, serviceMetadata } from "@/lib/services";
const service = serviceOffers.find(offer => offer.slug === "ai-automation")!;
export const metadata = serviceMetadata(service);
export default function Page() { return <ServicePage service={service} />; }
