"use client";

import { Section } from "@/components/Section";
import { TestimonialStrip } from "@/components/TestimonialStrip";
import Image from "next/image";
import { useState } from "react";

export default function MenuClient() {
  const [activeTab, setActiveTab] = useState<"cheesecakes" | "cakes" | "cookies">("cheesecakes");

  return (
    <>
      {/* Page Header */}
      <Section className="bg-gradient-to-b from-baer-cream to-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-lg mb-4">Available at trailer events or for preorder!</p>
          <h1 className="text-4xl md:text-5xl font-cormorant mb-8">
            Current Menu
          </h1>
          <p className="text-base leading-relaxed max-w-3xl mx-auto">
            {/* TODO: Add current menu items description or list here - this will be pasted from the actual menu page */}
            Check out our rotating selection of treats available at food truck events!
          </p>
        </div>
      </Section>

      {/* Special Order Menu */}
      <Section>
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-8">
            <div className="w-full h-px bg-gray-300 mb-8"></div>
            <h2 className="text-3xl md:text-4xl font-cormorant">
              Special Order Menu
            </h2>
          </div>

          {/* Tabs */}
          <div className="flex justify-center mb-8 border-b border-gray-300">
            <button
              onClick={() => setActiveTab("cheesecakes")}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === "cheesecakes"
                  ? "border-b-2 border-baer-rose text-baer-rose"
                  : "text-gray-600 hover:text-baer-rose"
              }`}
            >
              Cheesecakes
            </button>
            <button
              onClick={() => setActiveTab("cakes")}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === "cakes"
                  ? "border-b-2 border-baer-rose text-baer-rose"
                  : "text-gray-600 hover:text-baer-rose"
              }`}
            >
              Cakes & Cupcakes
            </button>
            <button
              onClick={() => setActiveTab("cookies")}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === "cookies"
                  ? "border-b-2 border-baer-rose text-baer-rose"
                  : "text-gray-600 hover:text-baer-rose"
              }`}
            >
              Cookies & Candies
            </button>
          </div>

          {/* Tab Content */}
          <div className="mt-8">
            {activeTab === "cheesecakes" && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-cormorant font-semibold mb-4">Cheesecakes</h3>
                </div>

                {/* Classic New York Style */}
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-xl font-semibold">9&quot; CLASSIC NEW YORK STYLE</h4>
                      <p className="text-gray-600 mt-1">Serves 12-14 people.</p>
                    </div>
                    <p className="text-lg font-bold text-baer-rose">$48.70</p>
                  </div>
                  <p className="text-sm text-gray-600 mt-3">
                    Individual sized squares available for $35.60/dzn<br />
                    Minimum order of 3 dozen per flavor applies
                  </p>
                </div>

                {/* Premium Flavors */}
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-xl font-semibold">9&quot; PREMIUM FLAVORS</h4>
                    <p className="text-lg font-bold text-baer-rose">$58.95</p>
                  </div>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-700">
                    <li>• Turtle</li>
                    <li>• Chocolate Chip Cookie Dough</li>
                    <li>• Peach Cobbler</li>
                    <li>• Blackberry Streusel</li>
                    <li>• Caramel Apple Pie</li>
                    <li>• Goat Cheese & Honey</li>
                    <li>• Irish Coffee</li>
                    <li>• Maple Bourbon Pecan</li>
                    <li>• Candy Cane</li>
                    <li>• Eggnog with Rum Caramel</li>
                  </ul>
                </div>

                {/* Premium Individual Servings */}
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-xl font-semibold">INDIVIDUAL SERVINGS</h4>
                      <p className="text-gray-600 mt-1">Individual squares of all the premium flavors</p>
                    </div>
                    <p className="text-lg font-bold text-baer-rose">$42.15 / dzn</p>
                  </div>
                </div>

                {/* Standard Flavors */}
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-xl font-semibold">9&quot; STANDARD FLAVORS</h4>
                    <p className="text-lg font-bold text-baer-rose">$54.35</p>
                  </div>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-700">
                    <li>• White Chocolate Berry</li>
                    <li>• Strawberry</li>
                    <li>• Fudge Brownie</li>
                    <li>• Salted Caramel Toffee</li>
                    <li>• Chocolate Peanut Butter Cup</li>
                    <li>• Cookies n&apos; Cream</li>
                    <li>• Red Velvet</li>
                    <li>• Chocolate French Silk</li>
                    <li>• Banana Cream Pie</li>
                    <li>• Key Lime Pie</li>
                    <li>• Zesty Lemon</li>
                    <li>• Pumpkin Pie</li>
                    <li>• Pumpkin Caramel Streusel</li>
                  </ul>
                </div>

                {/* Standard Individual Servings */}
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-xl font-semibold">INDIVIDUAL SERVINGS</h4>
                      <p className="text-gray-600 mt-1">Individual squares of all the standard flavors</p>
                    </div>
                    <p className="text-lg font-bold text-baer-rose">$39.35 / dzn</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "cakes" && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-cormorant font-semibold mb-4">Cakes & Cupcakes</h3>
                </div>

                {/* Standard Flavors */}
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h4 className="text-xl font-semibold mb-4">Standard Flavors</h4>
                  
                  <div className="grid md:grid-cols-2 gap-6 mb-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">8&quot; 2-LAYER CAKE</p>
                        <p className="text-sm text-gray-600">Serves 15-20 people</p>
                      </div>
                      <p className="text-lg font-bold text-baer-rose">$51.50</p>
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">9&quot; 2-LAYER CAKE</p>
                        <p className="text-sm text-gray-600">Serves 20-25 people</p>
                      </div>
                      <p className="text-lg font-bold text-baer-rose">$60.89</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mb-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">STANDARD CUPCAKES</p>
                        <p className="text-sm text-gray-600">Minimum order of 1 dozen per flavor required</p>
                      </div>
                      <p className="text-lg font-bold text-baer-rose">$35.60 / dzn</p>
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">MINI CUPCAKES</p>
                        <p className="text-sm text-gray-600">Minimum order of 3 dozen per flavor required</p>
                      </div>
                      <p className="text-lg font-bold text-baer-rose">$18.75 / dzn</p>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="font-semibold mb-3">Current Availability - Standard Flavors</p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-700">
                      <li>• Classic Vanilla</li>
                      <li>• Chocolate with Vanilla Buttercream</li>
                      <li>• Triple Chocolate</li>
                      <li>• Chocolate Peanut Butter Cup</li>
                      <li>• Chocolate Chip Cookie Dough</li>
                      <li>• Salted Caramel</li>
                      <li>• Cookies n&apos; Cream</li>
                      <li>• Mint Cookies n&apos; Cream</li>
                      <li>• Red Velvet with Cream Cheese</li>
                      <li>• Lemon</li>
                      <li>• Raspberry Vanilla</li>
                      <li>• Caramel Macchiato</li>
                      <li>• Banana with Brown Butter Buttercream</li>
                      <li>• Banana with Peanut Butter Buttercream</li>
                      <li>• Caramel Chai Latte</li>
                      <li>• Vanilla Chai Latte</li>
                    </ul>
                  </div>
                </div>

                {/* Premium Flavors */}
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h4 className="text-xl font-semibold mb-4">Premium Flavors</h4>
                  
                  <div className="grid md:grid-cols-2 gap-6 mb-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">8&quot; 2-LAYER CAKE</p>
                        <p className="text-sm text-gray-600">Serves 15-20 people</p>
                      </div>
                      <p className="text-lg font-bold text-baer-rose">$60.89</p>
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">9&quot; 2-LAYER CAKE</p>
                        <p className="text-sm text-gray-600">Serves 20-25 people</p>
                      </div>
                      <p className="text-lg font-bold text-baer-rose">$70.25</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mb-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">STANDARD CUPCAKES</p>
                        <p className="text-sm text-gray-600">Minimum order of 1 dozen per flavor required</p>
                      </div>
                      <p className="text-lg font-bold text-baer-rose">$42.15 / dzn</p>
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">MINI CUPCAKES</p>
                        <p className="text-sm text-gray-600">Minimum order of 3 dozen per flavor required</p>
                      </div>
                      <p className="text-lg font-bold text-baer-rose">$23.40 / dzn</p>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="font-semibold mb-3">Current Availability - Premium Flavors</p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-700">
                      <li>• Strawberry</li>
                      <li>• Mimosa</li>
                      <li>• Champagne</li>
                      <li>• Coconut Cream Pie</li>
                      <li>• Pumpkin Pie</li>
                      <li>• Pumpkin Cream Cheese</li>
                      <li>• Pumpkin Caramel Streusel</li>
                      <li>• Heath Bar</li>
                      <li>• Black Forrest</li>
                      <li>• Carrot with Cream Cheese Frosting</li>
                    </ul>
                  </div>
                </div>

                {/* Cake Balls */}
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-xl font-semibold">Cake Balls</h4>
                      <p className="text-sm text-gray-600 mt-1">Minimum order of 2 dozen per flavor required</p>
                    </div>
                    <p className="text-lg font-bold text-baer-rose">$33.70 / dzn</p>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="font-semibold mb-3">All Flavors</p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-700">
                      <li>• Vanilla</li>
                      <li>• Funfetti</li>
                      <li>• Chocolate Fudge</li>
                      <li>• Cookies n&apos; Cream</li>
                      <li>• Carrot Cake</li>
                      <li>• Lemon</li>
                      <li>• Pumpkin</li>
                      <li>• Red Velvet</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "cookies" && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-cormorant font-semibold mb-4">Cookies & Candies</h3>
                </div>

                {/* Cookies Section */}
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h4 className="text-xl font-semibold mb-4">Cookies</h4>

                  {/* Macarons */}
                  <div className="mb-6 pb-6 border-b border-gray-200">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-semibold">MACARONS</p>
                        <p className="text-sm text-gray-600">Minimum order of 2 dozen per flavor required</p>
                      </div>
                      <p className="text-lg font-bold text-baer-rose">$37.50 / dzn</p>
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-700 mt-4">
                      <li>• Vanilla Bean</li>
                      <li>• Vanilla Raspberry</li>
                      <li>• Lemon</li>
                      <li>• Key Lime</li>
                      <li>• Strawberries n&apos; Cream</li>
                      <li>• Strawberry Lemonade</li>
                      <li>• Strawberry Kiwi</li>
                      <li>• Blue Raspberry Lemonade</li>
                      <li>• Pink Lemonade</li>
                      <li>• Blackberry Lemonade</li>
                      <li>• Birthday Cake</li>
                      <li>• Scotcharoo</li>
                      <li>• Salted Caramel</li>
                      <li>• Honey Cinnamon</li>
                      <li>• Tiramisu</li>
                      <li>• Cinnamon Roll</li>
                      <li>• White Chocolate Blueberry Cheesecake</li>
                      <li>• Caramel Apple Pie</li>
                      <li>• Smores</li>
                      <li>• Blackberry Cobbler</li>
                      <li>• Nutella Toast</li>
                      <li>• Espresso</li>
                      <li>• Candy Cane</li>
                      <li>• Red Velvet</li>
                      <li>• Hot Cocoa with Marshmallow</li>
                    </ul>
                  </div>

                  {/* Other Cookies */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">ROUND FROSTED SUGAR COOKIE</p>
                        <p className="text-sm text-gray-600">Minimum order of 1 dozen</p>
                      </div>
                      <p className="text-lg font-bold text-baer-rose">$33.70 / dzn</p>
                    </div>

                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">CUT OUT SHAPE FROSTED SUGAR COOKIE</p>
                        <p className="text-sm text-gray-600">Minimum order of 1 dozen</p>
                      </div>
                      <p className="text-lg font-bold text-baer-rose">$44.99 / dzn</p>
                    </div>

                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">CHOCOLATE CHIP COOKIES</p>
                        <p className="text-sm text-gray-600">Minimum order of 1 dozen</p>
                      </div>
                      <p className="text-lg font-bold text-baer-rose">$19.65 / dzn</p>
                    </div>

                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">SALTED CARAMEL COOKIES</p>
                        <p className="text-sm text-gray-600">Minimum order of 1 dozen</p>
                      </div>
                      <p className="text-lg font-bold text-baer-rose">$22.48 / dzn</p>
                    </div>

                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">THUMBPRINTS</p>
                        <p className="text-sm text-gray-600">Minimum order of 1 dozen</p>
                      </div>
                      <p className="text-lg font-bold text-baer-rose">$22.48 / dzn</p>
                    </div>

                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">PEANUT BUTTER CUP COOKIES</p>
                        <p className="text-sm text-gray-600">Minimum order of 1 dozen</p>
                      </div>
                      <p className="text-lg font-bold text-baer-rose">$19.65 / dzn</p>
                    </div>
                  </div>
                </div>

                {/* Candies Section */}
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-xl font-semibold">Candies</h4>
                      <p className="text-sm text-gray-600 mt-1">Minimum order of 2 dozen per flavor required</p>
                    </div>
                    <p className="text-lg font-bold text-baer-rose">$18.75 / dzn</p>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="font-semibold mb-3">All Flavors</p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-700">
                      <li>• Sea Salt Caramels</li>
                      <li>• Carmarsh (Homemade caramel and marshmallow dipped in chocolate)</li>
                      <li>• Dark Chocolate Raspberry Cream</li>
                      <li>• Vanilla Bean Cream</li>
                      <li>• Coconut Cream</li>
                      <li>• Dark Chocolate Maple Cream</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Product Images */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="aspect-square rounded-lg overflow-hidden">
              <Image
                src="/images/products/menu-macarons.webp"
                alt="Colorful macarons"
                width={800}
                height={800}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square rounded-lg overflow-hidden">
              <Image
                src="/images/products/menu-custom-cookies.webp"
                alt="Custom decorated cookies"
                width={800}
                height={800}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square rounded-lg overflow-hidden">
              <Image
                src="/images/products/menu-decorated-cookies.webp"
                alt="Decorated cookies"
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
        quote="Best desserts, hands down, I've ever had."
        author="Bryan H."
      />
    </>
  );
}

