import { Section } from "@/components/Section";
import { TestimonialStrip } from "@/components/TestimonialStrip";
import Image from "next/image";

export const metadata = {
  title: "The Baking Baer Bakery | Custom Desserts & Food Truck in Central Illinois",
  description: "Handcrafted, made-from-scratch desserts including cheesecakes, cupcakes, and custom cakes. Serving Tazewell, Peoria, and surrounding Central Illinois counties.",
};

export default function HomePage() {
  return (
    <>
      {/* Hero Section with Events */}
      <Section noPadding className="relative bg-cover bg-center py-48">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/home-hero-background.webp"
            alt="The Baking Baer food truck"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-white/75"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-cormorant text-center mb-12">
            Come see The Baking Baer!
          </h1>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Event 1 */}
            <div className="bg-white/90 backdrop-blur-sm p-8 rounded-lg shadow-sm border border-gray-200">
              <h2 className="text-2xl font-cormorant font-semibold mb-3">
                Tasty Truck Tuesday
              </h2>
              <p className="text-gray-700 mb-1">Tuesday, Oct. 28: 4:30-6:30 pm</p>
              <p className="text-gray-600">Morton</p>
            </div>

            {/* Event 2 */}
            <div className="bg-white/90 backdrop-blur-sm p-8 rounded-lg shadow-sm border border-gray-200">
              <h2 className="text-2xl font-cormorant font-semibold mb-3">
                Tremont Hometown Christmas
              </h2>
              <p className="text-gray-700 mb-1">Saturday, Dec. 6: 4-7 pm</p>
              <p className="text-gray-600">Tremont</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Featured Product / Seasonal */}
      <Section>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-base md:text-lg leading-relaxed">
                Currently taking Thanksgiving orders from now until Nov. 12th! This maple bourbon pecan cheesecake is a crowd pleaser and the perfect addition to your gathering. Check out additional flavors on the full menu, and stay tuned on my facebook/instagram for more Thanksgiving specials.
              </p>
            </div>
            {/* Overlapping Images */}
            <div className="relative h-[400px] md:h-[500px]">
              {/* Back image (turkey cake pops - portrait) */}
              <div className="absolute right-0 top-0 w-3/5 h-full">
                <Image
                  src="/images/products/thanksgiving-turkey-cakepops.webp"
                  alt="Thanksgiving turkey cake pops"
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
              {/* Front image (pecan pie - landscape) */}
              <div className="absolute -left-4 bottom-16 w-3/5 h-3/5 z-10">
                <Image
                  src="/images/products/thanksgiving-pecan-pie.webp"
                  alt="Maple bourbon pecan cheesecake"
                  fill
                  className="object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* About the Baking Baer */}
      <Section className="bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-cormorant text-center mb-8">
            About the Baking Baer
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-center max-w-3xl mx-auto mb-12">
            Owner, Rebekah Baer, loves to bake her made from scratch recipes. A Tazewell County native, she has been crafting magic since childhood in her mother&apos;s kitchen. A combustion between a love for chemistry, and the inability to remain sedentary, fueled the passion for The Baking Baer. She has been honored with first place in Eli&apos;s Cheesecake&apos;s annual recipe contest two years in a row, and is delighted to be bringing original creations to central Illinois.
          </p>

          {/* Product Images Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="aspect-vertical rounded-lg overflow-hidden">
              <Image
                src="/images/products/home-cupcake-display.webp"
                alt="A tiered tray of delicious cupcakes"
                width={800}
                height={800}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-vertical rounded-lg overflow-hidden">
              <Image
                src="/images/products/home-cookie-cake.webp"
                alt="Chocolate and cookies cake"
                width={800}
                height={800}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-vertical rounded-lg overflow-hidden">
              <Image
                src="/images/products/home-orange-mimosa.webp"
                alt="A tray of decadent orange mimosa cupcakes"
                width={800}
                height={800}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Testimonial */}
      <TestimonialStrip
        quote="Unbelievably delicious baked goods with an amazing selection of mouth-watering cheesecakes that will tickle your tastebuds with every bite!"
        author="Justin J."
      />
    </>
  );
}

