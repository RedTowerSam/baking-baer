import { Section } from "@/components/Section";
import { TestimonialStrip } from "@/components/TestimonialStrip";
import Image from "next/image";

export const metadata = {
  title: "Meet the Team | The Baking Baer Bakery",
  description: "Meet the talented bakers and decorators behind The Baking Baer's award-winning desserts in Central Illinois.",
};

type StaffMemberCardProps = {
  name: string;
  role?: string;
  bio: string;
  imageSrc?: string;
  imageAlt: string;
};

function StaffMemberCard({ name, role, bio, imageSrc, imageAlt }: StaffMemberCardProps) {
  return (
    <div className="mb-12">
      <div className="grid md:grid-cols-[280px_1fr] gap-8 items-start">
        <div className="w-64 h-64 rounded-lg overflow-hidden mx-auto md:mx-0 shadow-md">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={256}
              height={256}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="bg-gray-200 w-full h-full flex items-center justify-center">
              <p className="text-gray-500 text-center px-4 text-sm">{imageAlt}</p>
            </div>
          )}
        </div>
        <div>
          <h3 className="text-2xl font-cormorant font-semibold mb-2">{name}</h3>
          {role && <p className="text-baer-rose font-medium mb-3">{role}</p>}
          <p className="text-base leading-relaxed text-gray-700">{bio}</p>
        </div>
      </div>
    </div>
  );
}

export default function StaffPage() {
  return (
    <>
      {/* Page Header */}
      <Section className="bg-gradient-to-b from-baer-cream to-white">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-cormorant text-center mb-8">
            Meet our Team
          </h1>
        </div>
      </Section>

      {/* Team Members */}
      <Section>
        <div className="max-w-4xl mx-auto px-4">
          <StaffMemberCard
            name="Rebekah Baer"
            role="Owner"
            bio="Owner, Rebekah Baer, loves to bake her made from scratch recipes. A Tazewell County native, she has been crafting magic since childhood in her mother's kitchen. A combustion between a love for chemistry, and the inability to remain sedentary, fueled the passion for The Baking Baer. She has been honored with first place in Eli's Cheesecake's annual recipe contest two years in a row, and is delighted to be bringing original creations to central Illinois."
            imageSrc="/images/staff/rebekah.webp"
            imageAlt="Rebekah Baer"
          />

          <StaffMemberCard
            name="Brooke Nafziger"
            bio="Brooke brings the energy, along with talented artistic skills. She loves decorating, whether it's cakes, cupcakes, cookies or cake balls. She's constantly bringing new ideas and decorating techniques to the table, and is always happy to serve with a smile."
            imageSrc="/images/staff/brooke.webp"
            imageAlt="Brooke Nafziger"
          />

          <StaffMemberCard
            name="Kierra Riggenbach"
            bio="Kierra is my cheesecake queen. Mastering the art of baking them in no time, she cranks out a portion of them weekly. She enjoys all aspects of the job, but especially the testing of products to ensure their quality."
            imageSrc="/images/staff/kierra.webp"
            imageAlt="Kierra Riggenbach"
          />

          <StaffMemberCard
            name="Adelle Baker"
            bio="Adelle has been with The Baking Baer since near the beginning. Despite being away at college in Indiana, she still finds time during the summer and holiday breaks to help out at the shop. When she's around you can catch her doing anything from working food truck events, to production at the kitchen, training new staff, or managing marketing and promotional items. We're always happy to have her around."
            imageSrc="/images/staff/adelle.webp"
            imageAlt="Adelle Baker"
          />
        </div>
      </Section>

      {/* Testimonial */}
      <TestimonialStrip
        quote="Absolutely Amazing!!!! Best cheesecakes ever!!!"
        author="Dagny M."
      />
    </>
  );
}

