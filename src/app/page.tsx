"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureCardTwentyNine from '@/components/sections/feature/featureCardTwentyNine/FeatureCardTwentyNine';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="mediumLargeSizeMediumTitles"
        background="aurora"
        cardStyle="layered-gradient"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Punjabi Chaap Corner"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "sparkles-gradient",
      }}
      title="Punjabi Chaap Corner"
      description="स्वाद जो दिल जीत ले ❤️. Great place to fill your tummy with delicious meals of your choice."
      buttons={[
        {
          text: "Order Now",
          href: "#menu",
        },
        {
          text: "View Menu",
          href: "#menu",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/top-view-chicken-chicken-with-onion-herbs-lavash-sauce-bowls-colorful-spices_140725-73672.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/top-close-up-view-chicken-chicken-with-lemon-herbs-cutting-board-bowls-spices_140725-72524.jpg",
          alt: "Close-up chicken",
        },
        {
          src: "http://img.b2bpic.net/free-photo/top-view-chicken-garlic-onion-chicken-with-herbs-lavash-sauce-colorful-spices_140725-73684.jpg",
          alt: "Chicken with herbs",
        },
        {
          src: "http://img.b2bpic.net/free-photo/side-view-chicken-kebab-with-red-onion-greens-dried-barberry-pita_141793-4838.jpg",
          alt: "Chicken kebab",
        },
        {
          src: "http://img.b2bpic.net/free-photo/chicken-breast-pieces-sish-kebab-grilled-served-with-cream-sauce-sumakh-lettuce_114579-243.jpg",
          alt: "Sish kebab",
        },
        {
          src: "http://img.b2bpic.net/free-photo/chicken-kebab-rice-near-condiments_23-2147894709.jpg",
          alt: "Kebab and rice",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Authentic Taste",
        },
        {
          type: "text",
          text: "Fresh Ingredients",
        },
        {
          type: "text",
          text: "Quick Service",
        },
        {
          type: "text",
          text: "Family Friendly",
        },
        {
          type: "text",
          text: "Best in Town",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Welcome to Punjabi Chaap Corner"
      description="One of the most loved family restaurants in Chhibramau, serving delicious Punjabi-style chaap, fast food, and flavorful meals at affordable prices."
      metrics={[
        {
          value: "100%",
          title: "Fresh Ingredients",
        },
        {
          value: "5*",
          title: "Authentic Taste",
        },
        {
          value: "Daily",
          title: "Quick Service",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/group-friends-having-lunch-together-restaurant_23-2150520075.jpg"
      mediaAnimation="blur-reveal"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          name: "Kadai Chaap",
          price: "₹150",
          imageSrc: "http://img.b2bpic.net/free-photo/nutritious-indian-dosa-assortment_23-2149086077.jpg",
        },
        {
          id: "2",
          name: "Tandoori Chaap",
          price: "₹140",
          imageSrc: "http://img.b2bpic.net/free-photo/indian-food-with-sauce-high-angle_23-2148747686.jpg",
        },
        {
          id: "3",
          name: "Malai Chaap",
          price: "₹160",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-pakistani-dish-arrangement_23-2148825102.jpg",
        },
        {
          id: "4",
          name: "Puri Sabji",
          price: "₹80",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-baked-hotcakes-with-seeds-grey-surface-oven-bake-cake-pie-potato_140725-117699.jpg",
        },
        {
          id: "5",
          name: "Fast Food Mix",
          price: "₹120",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-french-fries-with-dark-bread-brown-table_140725-104021.jpg",
        },
        {
          id: "6",
          name: "Special Combo",
          price: "₹190",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-marinated-chicken-with-plate-pasta_141793-499.jpg",
        },
      ]}
      title="Best Selling Dishes"
      description="Our signature dishes crafted with authentic Punjabi flavors."
    />
  </div>

  <div id="why-us" data-section="why-us">
      <FeatureCardTwentyNine
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Family Friendly",
          description: "Perfect environment for dinner.",
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-shop-small-business_23-2149196186.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/happy-family-enjoying-time-together_23-2149283540.jpg",
          buttonText: "Learn More",
        },
        {
          title: "Hygienic Cooking",
          description: "Food prepared with strict safety.",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-people-celebrating-together_23-2149213377.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/business-people-dining-together-concept_53876-26275.jpg",
          buttonText: "Learn More",
        },
        {
          title: "Fast Delivery",
          description: "Quick doorstep service.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-placing-dishware-round-table-restaurant_23-2147936235.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/meat-soup-with-vegetables-served-with-onion-barberry-herbs_140725-7982.jpg",
          buttonText: "Learn More",
        },
      ]}
      title="Why Choose Us?"
      description="We ensure the best experience for our food lovers."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Devansh Dwivedi",
          role: "Foodie",
          testimonial: "Chhibramau ka sabse decent restaurant.",
          imageSrc: "http://img.b2bpic.net/free-photo/adults-enjoying-mexican-food_23-2149663830.jpg",
        },
        {
          id: "2",
          name: "Happy Customer",
          role: "Diner",
          testimonial: "Great place to fill your tummy with delicious meals.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-with-food_23-2148899055.jpg",
        },
        {
          id: "3",
          name: "Local Reviewer",
          role: "Food Critic",
          testimonial: "Food quality kaafi acchi hai.",
          imageSrc: "http://img.b2bpic.net/free-photo/two-men-discussing-content-laptop-cafe_1170-511.jpg",
        },
        {
          id: "4",
          name: "Family Visitor",
          role: "Local",
          testimonial: "Very delicious and affordable food.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-showing-slices-fresh-apple_114579-30526.jpg",
        },
        {
          id: "5",
          name: "Frequent Eater",
          role: "Diner",
          testimonial: "Best Punjabi taste in town.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-eating-sushi-park-picnic-nature_169016-22794.jpg",
        },
      ]}
      title="Customer Reviews"
      description="Hear what our happy customers are saying."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "11AM-11PM",
          title: "Open Daily",
          items: [
            "Extended Hours",
            "Always Fresh",
          ],
        },
        {
          id: "m2",
          value: "₹1-200",
          title: "Affordable",
          items: [
            "Family Friendly",
            "Budget Options",
          ],
        },
        {
          id: "m3",
          value: "All Day",
          title: "Services",
          items: [
            "Dine-In",
            "Delivery",
          ],
        },
      ]}
      title="Our Reach"
      description="Serving the Chhibramau community daily."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "rotated-rays-static",
      }}
      text="Visit us at INFRONT OF SANT GUEST HOUSE, NH 34, GT Road, Chhibramau, Uttar Pradesh 209721."
      buttons={[
        {
          text: "Contact Us",
          href: "tel:+910000000000",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Punjabi Chaap Corner"
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "About",
              href: "#about",
            },
          ],
        },
        {
          title: "Location",
          items: [
            {
              label: "NH 34, GT Road, Chhibramau",
              href: "#",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Dine-In",
              href: "#",
            },
            {
              label: "Delivery",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="Punjabi Chaap Corner © 2026"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
