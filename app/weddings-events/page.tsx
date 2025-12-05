import { Section } from "@/components/Section";
import Image from "next/image";

export const metadata = {
  title: "Weddings & Events | Custom Dessert Tables | The Baking Baer",
  description: "Custom wedding cakes, dessert bars, and event catering in Central Illinois. Book your free tasting and consultation today!",
};

export default function WeddingsEventsPage() {
  return (
    <>
      {/* Hero Section */}
      <Section className="bg-gradient-to-b from-baer-cream to-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-cormorant mb-6">
            Weddings and Events
          </h1>
          <p className="text-lg leading-relaxed max-w-3xl mx-auto">
            We&apos;re happy to accept custom orders for all of your special occasions. Please contact us for information on setting up your consultation and tasting session.
          </p>
        </div>
      </Section>

      {/* Services Sections */}
      <Section>
        <div className="max-w-4xl mx-auto px-4 space-y-12">
          {/* Custom Orders */}
          <div>
            <h2 className="text-2xl md:text-3xl font-cormorant font-semibold mb-4">
              Custom Orders Available
            </h2>
            <p className="text-base leading-relaxed text-gray-700">
              If you see it, we can probably do it. Frosted sugar cookies, custom cakes, cupcakes, cake balls, etc. I am only able to take a handful of custom orders each week so please reach out as much in advance as you can to secure your date. A 50% deposit is required at booking for all custom decorating orders.
            </p>
          </div>

          {/* Weddings */}
          <div>
            <h2 className="text-2xl md:text-3xl font-cormorant font-semibold mb-4">
              Weddings
            </h2>
            <p className="text-base leading-relaxed text-gray-700">
              The Baking Baer offers the perfect desserts to complete your perfect day. Whether you&apos;re looking for the traditional tiered cake, or a dessert bar with all sorts of bite sized treats, we&apos;ve got you covered. Book a free tasting & consultation consisting of classic vanilla cupcakes, chocolate cupcakes & white chocolate berry cheesecake. Other flavors may be selected to sample for a small fee. We love being the sweetest part of your special day.
            </p>
          </div>

          {/* Special Events */}
          <div>
            <h2 className="text-2xl md:text-3xl font-cormorant font-semibold mb-4">
              Special Events
            </h2>
            <p className="text-base leading-relaxed text-gray-700">
              Our favorite thing we do is make your special day as delicious as possible. Whether it&apos;s a wedding, a birthday, a reunion, or any other event you can dream up.
            </p>
          </div>
        </div>
      </Section>

      {/* Event Gallery */}
      <Section className="bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="aspect-square rounded-lg overflow-hidden">
              <Image
                src="/images/events/event-desserts.webp"
                alt="Event dessert display"
                width={800}
                height={800}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square rounded-lg overflow-hidden">
              <Image
                src="/images/events/wedding-cookies.webp"
                alt="Wedding decorated cookies"
                width={800}
                height={800}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square rounded-lg overflow-hidden">
              <Image
                src="/images/events/dessert-bars.webp"
                alt="Dessert bar setup"
                width={800}
                height={800}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Tagline */}
      <Section className="bg-baer-cream">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-cormorant italic">
            Life is short. Eat dessert first.
          </h2>
        </div>
      </Section>
    </>
  );
}

