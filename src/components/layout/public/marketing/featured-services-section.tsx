import { connection } from "next/server";
import { Wrench } from "lucide-react";
import { getPublicServices, type PublicService } from "@/api/service.api";
import FeaturedServiceCards from "@/components/layout/public/featured-service-cards";
import SectionHeading from "./section-heading";

export default async function FeaturedServicesSection() {
  await connection();

  let services: PublicService[] = [];
  let loadError = false;

  try {
    const response = await getPublicServices();
    if (!response.success || !Array.isArray(response.data?.services)) {
      throw new Error("The service list response was invalid.");
    }
    services = response.data.services;
  } catch (error) {
    console.error("Could not load homepage services", error);
    loadError = true;
  }

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <SectionHeading
            eyebrow="Available services"
            title="Find the right help for the job"
            description="Explore current service listings from credential-reviewed technicians. Service details and prices come directly from the FieldProBD catalog."
          />
        </div>
        <div className="mt-9">
          {loadError ? (
            <div
              role="alert"
              className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-950"
            >
              <h3 className="font-semibold">Services are temporarily unavailable</h3>
              <p className="mt-2 leading-6 text-amber-900">
                We couldn’t load the live service catalog. Please try again
                shortly.
              </p>
            </div>
          ) : services.length > 0 ? (
            <FeaturedServiceCards services={services} />
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
              <Wrench
                aria-hidden="true"
                className="mx-auto size-8 text-slate-400"
              />
              <h3 className="mt-4 font-semibold text-slate-900">
                No services are listed yet
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Check back soon to see services published by approved
                technicians.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
