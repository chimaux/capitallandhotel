import React, { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import {
  ChevronLeft, ChevronRight, Star, Coffee, Shield, Clock,
  UtensilsCrossed, Shirt, Phone, MapPin, Quote, ChevronDown,
  PhoneCall, MessageCircle, Sparkles, BedDouble, Waves, Heart,
  CheckCircle2, ArrowRight, Zap, ChefHat,
  Award, TrendingUp
} from "lucide-react";
import { Link } from "react-router-dom";







// Fix default marker icon issue in React
const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

export const Home = () => {
  const hotelLocation = [6.6703923, 3.2916837];
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const [imageHovered, setImageHovered] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  // Hotel Schema Data
  const hotelSchema = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "name": "JJCapital Land Hotel & Suites",
    "alternateName": "Capital Land Hotel",
    "description": "Affordable luxury hotel in Ijaiye Ojokoro, Lagos with 12 beautifully appointed rooms, bar, restaurant, and 24/7 power. Perfect for business and leisure travelers seeking comfort and serenity.",
    "url": "https://capitallandhotel.com",
    "logo": "https://capitallandhotel.com/logo.png",
    "image": [
      "https://capitallandhotel.com/jjcapital-land-hotel-exterior-ijaiye-lagos.jpg",
      "https://capitallandhotel.com/jjcapital-land-hotel-building-ojokoro.jpg",
      "https://capitallandhotel.com/jjcapital-land-hotel-room-air-conditioned-ijaiye.jpg"
    ],
    "priceRange": "₦12000 - ₦15000",
    "starRating": {
      "@type": "Rating",
      "ratingValue": "4",
      "bestRating": "5"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "34 Oliyide Street",
      "addressLocality": "Ojokoro Ijaiye",
      "addressRegion": "Lagos",
      "postalCode": "100001",
      "addressCountry": "NG"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "6.6703923",
      "longitude": "3.2916837"
    },
    "telephone": "+2349072027229",
    "email": "info@capitallandhotel.com",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59"
      }
    ],
    "amenityFeature": [
      { "@type": "LocationFeatureSpecification", "name": "24/7 Power Supply", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Air Conditioning", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Free WiFi", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Bar", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Restaurant", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Laundry Service", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "CCTV Security", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Daily Breakfast", "value": true }
    ],
    "hasMap": "https://www.google.com/maps?q=6.6703923,3.2916837",
    "sameAs": [
      "https://wa.me/+2349072027229",
      "https://www.instagram.com/capitallandhotel",
      "https://www.facebook.com/capitallandhotel"
    ],
    "potentialAction": {
      "@type": "ReserveAction",
      "name": "Book a Room",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://wa.me/+2349072027229",
        "actionPlatform": [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/IOSPlatform",
          "http://schema.org/AndroidPlatform"
        ]
      },
      "result": {
        "@type": "LodgingReservation",
        "name": "Hotel Room Booking"
      }
    }
  };

  // FAQ Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What are the room rates at JJCapital Land Hotel?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our room rates range from ₦15,000 to ₦20,000 per night, depending on the room type and season. All rooms include complimentary breakfast, air conditioning, and 24/7 power supply."
        }
      },
      {
        "@type": "Question",
        "name": "Is JJCapital Land Hotel located in a safe area of Lagos?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, JJCapital Land Hotel is located at 34 Oliyide Street, Ojokoro Ijaiye, Lagos — a peaceful and secure residential area. We have 24/7 CCTV surveillance and security personnel on-site."
        }
      },
      {
        "@type": "Question",
        "name": "Does the hotel have a restaurant and bar?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we have an in-house kitchen serving delicious local and continental dishes, as well as a bar offering cold drinks and tasty snacks. Popular dishes include Jollof Rice (₦3,500), Pounded Yam with Egusi (₦4,500), and Pepper Soup (₦5,000)."
        }
      },
      {
        "@type": "Question",
        "name": "How do I book a room at JJCapital Land Hotel?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can book directly via WhatsApp at +234 907 202 7229. We recommend booking in advance, especially during weekends and holidays, as we only have 12 rooms available."
        }
      },
      {
        "@type": "Question",
        "name": "What amenities are available at JJCapital Land Hotel?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our amenities include 24/7 uninterrupted power, air-conditioned rooms with fresh linens, daily complimentary breakfast, free WiFi, a bar, home-cooked meals, laundry service, and secure premises with CCTV monitoring."
        }
      }
    ]
  };

  // Breadcrumb Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://capitallandhotel.com/"
      }
    ]
  };

  // Organization Schema
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "JJCapital Land Hotel & Suites",
    "alternateName": "JJCapital Hotel",
    "url": "https://capitallandhotel.com",
    "logo": "https://capitallandhotel.com/logo.png",
    "description": "Affordable luxury hotel in Ijaiye Ojokoro, Lagos, Nigeria. 12 rooms, bar, restaurant, 24/7 power.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "34 Oliyide Street",
      "addressLocality": "Ojokoro Ijaiye",
      "addressRegion": "Lagos",
      "postalCode": "100001",
      "addressCountry": "NG"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+234-907-202-7229",
      "contactType": "Reservations",
      "availableLanguage": ["English"]
    },
    "sameAs": [
      "https://wa.me/+2349072027229",
      "https://www.instagram.com/capitallandhotel",
      "https://www.facebook.com/capitallandhotel"
    ]
  };

  // WebSite Schema with SearchAction
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "JJCapital Land Hotel & Suites",
    "url": "https://capitallandhotel.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://capitallandhotel.com/search?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  const slides = [
    {
      image: "./jjcapital-land-hotel-exterior-ijaiye-lagos.jpg",
      title: "Escape to Serenity",
      subtitle: "No meetings, just massages. Your perfect getaway at JJCapital Land Hotel, Ijaiye Ojokoro.",
      highlight: "Affordable luxury from ₦15,000/night — Book via WhatsApp",
    },
    {
      image: "./heroImage2.jpg",
      title: "Flavorful Retreat Awaits",
      subtitle: "No WiFi password, no stress — just Afang soup bold enough to reboot your soul at our Lagos hotel.",
      highlight: null,
    },
    {
      image: "./heroImage3.jpg",
      title: "Love in Every Stay",
      subtitle: "Frequent happy couples turning every day into a love fest at our serene Ijaiye hotel.",
      highlight: "Because true love is our favorite token of joy.",
    },
    {
      image: "./heroImage4.jpg",
      title: "Pure Tranquility in Lagos",
      subtitle: "Serenity so smooth, even your thoughts exhale at JJCapital Land Hotel & Suites.",
      highlight: "Relaxation isn't a luxury — it's the baseline here.",
    },
  ];

  const services = [
    { icon: <Zap className="w-6 h-6" />, title: "24/7 Power", desc: "Uninterrupted electricity supply — no generators needed" },
    { icon: <BedDouble className="w-6 h-6" />, title: "Comfy Rooms", desc: "12 air-conditioned rooms with fresh linens & daily cleaning" },
    { icon: <Coffee className="w-6 h-6" />, title: "Daily Breakfast", desc: "Complimentary morning meal with every booking" },
    { icon: <Clock className="w-6 h-6" />, title: "Always Open", desc: "24/7 front desk support for all guest needs" },
    { icon: <Waves className="w-6 h-6" />, title: "Bar Service", desc: "Cold drinks & tasty snacks in our lounge" },
    { icon: <ChefHat className="w-6 h-6" />, title: "Home Cooking", desc: "Hearty local dishes made to order — Jollof, Pounded Yam & more" },
    { icon: <Shirt className="w-6 h-6" />, title: "Fresh Laundry", desc: "Quick cleaning service available for guests" },
    { icon: <Shield className="w-6 h-6" />, title: "Peace of Mind", desc: "Secure premises with 24/7 CCTV monitoring" },
  ];

  const meals = [
    { name: "Jollof Rice", price: "₦3,500 - ₦5,000", desc: "with chicken/fish and veg only", tag: "Bestseller" },
    { name: "Pounded Yam", price: "₦5000", desc: "with egusi/ogbono + assorted meat", tag: "Chef's Pick" },
    { name: "Egusi Soup", price: "₦4,000 - ₦5000", desc: "with fufu/semo + fish/meat", tag: null },
    { name: "Pepper Soup", price: "₦5,000, ₦12,000", desc: "goat meat | catfish", tag: "Spicy" },
    { name: "White Rice & Stew", price: "₦3,200 - ₦5,000", desc: " with beef, chicken or fish", tag: null },
    { name: "Eba & Okra Soup", price: "₦3,500 - ₦5,000", desc: "with stockfish, pomo, panla", tag: null },
    { name: "noodles", price: "₦2,500", desc: "with eggs, Spring onions, Cabbage, spinach, green peas, cucumber, carrot", tag: "Snack" },
  ];

  const testimonials = [
    {
      text: "The most peaceful stay I've had in Lagos. The staff treated us like family, and the Afang soup was unforgettable! JJCapital is now my go-to hotel in Ijaiye.",
      author: "Chioma O.",
      location: "Lagos",
      rating: 5,
    },
    {
      text: "Clean, secure, and incredibly affordable. JJCapital Land Hotel is now my go-to hotel whenever I'm in Ojokoro Ijaiye. The 24/7 power was a game changer!",
      author: "Emeka N.",
      location: "Abuja",
      rating: 5,
    },
    {
      text: "The room was spotless, breakfast was delicious, and the bar had great vibes. 10/10 would recommend this hidden gem in Lagos!",
      author: "Adebola T.",
      location: "Ibadan",
      rating: 5,
    },
  ];

  const faqs = [
    {
      q: "What are the room rates at JJCapital Land Hotel?",
      a: "Our room rates range from ₦15,000 to ₦20,000 per night, depending on the room type and season. All rooms include complimentary breakfast, air conditioning, and 24/7 power supply."
    },
    {
      q: "Is the hotel located in a safe area of Lagos?",
      a: "Yes, JJCapital Land Hotel is located at 34 Oliyide Street, Ojokoro Ijaiye, Lagos — a peaceful and secure residential area. We have 24/7 CCTV surveillance and security personnel on-site."
    },
    {
      q: "Does the hotel have a restaurant and bar?",
      a: "Yes, we have an in-house kitchen serving delicious local and continental dishes, as well as a bar offering cold drinks and tasty snacks. Popular dishes include Jollof Rice (₦3,500), Pounded Yam with Egusi (₦4,500), and Pepper Soup (₦5,000)."
    },
    {
      q: "How do I book a room at JJCapital Land Hotel?",
      a: "You can book directly via WhatsApp at +234 907 202 7229. We recommend booking in advance, especially during weekends and holidays, as we only have 12 rooms available."
    },
    {
      q: "What amenities are included?",
      a: "Our amenities include 24/7 uninterrupted power, air-conditioned rooms with fresh linens, daily complimentary breakfast, free WiFi, a bar, home-cooked meals, laundry service, and secure premises with CCTV monitoring."
    },
  ];



  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

// Intersection Observer for scroll animations
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: true,
          }));

          // Stop observing once the animation has been triggered
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  document.querySelectorAll("[data-animate]").forEach((el) => {
    observer.observe(el);
  });

  return () => observer.disconnect();
}, []);


  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const whatsappLink = "https://wa.me/+2349072027229";
  const phoneNumber = "+2349072027229";

  return (
    <>
      {/* ===== SEO: SCHEMA MARKUP ===== */}
      <Helmet>
        {/* Primary Meta Tags */}
        <title>JJCapital Land Hotel & Suites | Affordable Luxury Hotel in Ijaiye Ojokoro, Lagos</title>
        <meta name="title" content="JJCapital Land Hotel & Suites | Affordable Luxury Hotel in Ijaiye Ojokoro, Lagos" />
        <meta name="description" content="Book JJCapital Land Hotel in Ijaiye Ojokoro, Lagos. 12 beautiful rooms from ₦15,000/night. 24/7 power, bar, restaurant, free WiFi & CCTV security. Reserve via WhatsApp +234 907 202 7229." />
        <meta name="keywords" content="hotel in Lagos, hotel in Ijaiye, hotel in Ojokoro, affordable hotel Lagos, JJCapital Hotel, budget hotel Lagos, hotel near me Lagos, rooms in Ijaiye, best hotel Ojokoro, hotel with 24/7 power Lagos, hotel with bar Lagos, hotel with restaurant Lagos" />
        <meta name="author" content="JJCapital Land Hotel & Suites" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <link rel="canonical" href="https://capitallandhotel.com/" />

        {/* Language & Region */}
        <html lang="en-NG" />
        <meta name="geo.region" content="NG-LA" />
        <meta name="geo.placename" content="Ojokoro Ijaiye, Lagos, Nigeria" />
        <meta name="geo.position" content="6.6703923;3.2916837" />
        <meta name="ICBM" content="6.6703923, 3.2916837" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="business.business" />
        <meta property="og:url" content="https://capitallandhotel.com/" />
        <meta property="og:title" content="JJCapital Land Hotel & Suites | Affordable Luxury in Ijaiye Ojokoro, Lagos" />
        <meta property="og:description" content="Escape the hustle of Lagos at JJCapital Land Hotel. 12 beautiful rooms, bar, restaurant & 24/7 power. Book from ₦15,000/night via WhatsApp." />
        <meta property="og:image" content="https://capitallandhotel.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_NG" />
        <meta property="business:contact_data:street_address" content="34 Oliyide Street" />
        <meta property="business:contact_data:locality" content="Ojokoro Ijaiye" />
        <meta property="business:contact_data:region" content="Lagos" />
        <meta property="business:contact_data:postal_code" content="100001" />
        <meta property="business:contact_data:country_name" content="Nigeria" />
        <meta property="business:contact_data:phone_number" content="+2349072027229" />
        <meta property="business:contact_data:website" content="https://capitallandhotel.com" />
        <meta property="place:location:latitude" content="6.6703923" />
        <meta property="place:location:longitude" content="3.2916837" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://capitallandhotel.com/" />
        <meta property="twitter:title" content="JJCapital Land Hotel & Suites | Affordable Luxury in Lagos" />
        <meta property="twitter:description" content="Book your stay at JJCapital Land Hotel, Ijaiye Ojokoro. 12 rooms, bar, restaurant & 24/7 power from ₦15,000/night." />
        <meta property="twitter:image" content="https://capitallandhotel.com/og-image.jpg" />

        {/* Mobile & Theme */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
        <meta name="theme-color" content="#0f766e" />
        <meta name="msapplication-TileColor" content="#0f766e" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="JJCapital Hotel" />

        {/* Preconnect for Performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://{s}.tile.openstreetmap.org" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />

        {/* Schema Markup */}
        <script type="application/ld+json">{JSON.stringify(hotelSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
      </Helmet>

      <div className="min-h-screen bg-white font-sans text-gray-800">
        {/* ===== HERO SECTION ===== */}
        <section className="relative h-screen min-h-[600px] overflow-hidden">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? "opacity-100" : "opacity-0"
                }`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/85" />
            </div>
          ))}

          <div className="relative z-10 h-full flex items-center justify-center px-4">
            <div className="text-center max-w-4xl">
              <div className={`mb-6 flex justify-center ${slides[currentSlide].title == "Escape to Serenity" ? "mt-[50px]" : ""}`}>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-white/90 text-sm font-medium">Top Rated Hotel in Ijaiye Ojokoro, Lagos</span>
                </div>
              </div>

              <h1 className="text-3xl  md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
                {slides[currentSlide].title}
              </h1>
              <p className="text-lg font-bold sm:text-xl md:text-2xl text-white mb-4 max-w-3xl mx-auto leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
                {width > 640 ? slides[currentSlide].subtitle : ""}
              </p>
              {slides[currentSlide].highlight && (
                <p className="text-amber-400 font-semibold text-lg md:text-xl mb-8">
                  {width > 640 ? slides[currentSlide].highlight : ""}
                </p>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full text-base font-bold transition-all hover:shadow-xl hover:scale-105"
                >
                  <MessageCircle className="w-5 h-5" />
                  Reserve Your Stay
                </a>
                <button
                  onClick={() => scrollToSection("about")}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full text-base font-semibold transition-all border border-white/30"
                >
                  Explore More
                  <ChevronDown className="w-4 h-4 animate-bounce" />
                </button>
              </div>

              {/* Quick Contact */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-white/70 text-sm">
                <a href={`tel:${phoneNumber}`} className="flex items-center gap-2 hover:text-white transition-colors">
                  <Phone className="w-4 h-4" />
                  {phoneNumber}
                </a>
                <span className="hidden sm:inline">|</span>
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  34 Oliyide St, Ojokoro Ijaiye, Lagos
                </span>
              </div>
            </div>
          </div>

          {/* Slide Controls */}
          <button
            onClick={prevSlide}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 sm:w-14 sm:h-14 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110 border border-white/20"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 sm:w-14 sm:h-14 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110 border border-white/20"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all duration-500 ${index === currentSlide ? "w-8 bg-amber-400" : "w-2 bg-white/50 hover:bg-white/80"
                  }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 hidden sm:block">
            <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
              <div className="w-1.5 h-3 bg-white/80 rounded-full animate-bounce" />
            </div>
          </div>
        </section>

        {/* ===== TRUST BADGES ===== */}
        <section className="bg-teal-900 py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { value: "12", label: "Beautiful Rooms", icon: <BedDouble className="w-5 h-5" /> },
                { value: "₦15k", label: "Starting Price/Night", icon: <TrendingUp className="w-5 h-5" /> },
                { value: "24/7", label: "Power & Front Desk", icon: <Zap className="w-5 h-5" /> },
                { value: "100%", label: "Guest Satisfaction", icon: <Award className="w-5 h-5" /> },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="flex items-center gap-2 text-amber-400 mb-1">
                    {stat.icon}
                  </div>
                  <span className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</span>
                  <span className="text-teal-200 text-sm mt-1">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== ABOUT SECTION ===== */}
        <section id="about" className="py-20 lg:py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div
                id="about-text"
                data-animate
                className={`transition-all duration-1000 ${isVisible["about-text"] ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                  }`}
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-12 h-0.5 bg-amber-500" />
                  <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">About Us</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-teal-900 mb-6 leading-tight">
                  JJCapital Land Hotel & Suites
                </h2>
                <p className="text-lg text-gray-700 font-medium mb-4">
                  Welcome to JJCapital Land Hotel, locally known as Capital land Hotel — Ijaiye Ojokoro, Lagos. A Hidden Gem of Serenity & Style!
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Escape the hustle of Lagos and unwind in tranquil luxury where exceptional service meets affordability.
                  With 12 beautifully appointed rooms, a vibrant bar, and a homely kitchen serving delicious meals,
                  we offer a personalized retreat designed for comfort and relaxation in the heart of Ojokoro Ijaiye.
                </p>

                <div className="space-y-3 mb-8">
                  {[
                    "Intimate & Peaceful — Only 12 rooms means exclusive attention for every guest",
                    "Exceptional Service — From check-in to check-out, we treat you like family",
                    "Tasty Bites & Sips — Local & continental dishes and refreshing drinks at our bar",
                    "Prime Location — Close enough to explore Lagos, yet far enough to enjoy serenity",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Heart className="w-3 h-3 text-teal-700" />
                      </div>
                      <span className="text-gray-700 text-sm sm:text-base">{item}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-teal-700 hover:bg-teal-800 text-white px-8 py-3.5 rounded-full font-semibold transition-all hover:shadow-lg hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-5 h-5" />
                  Book Your Stay
                </a>
              </div>

              <div
                id="about-image"
                data-animate
                className={`relative transition-all duration-1000 delay-300 ${isVisible["about-image"] ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
                  }`}
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="./jjcapital-land-hotel-building-ojokoro.jpg"
                    alt="JJCapital Land Hotel Building Exterior - Affordable Luxury Hotel in Ijaiye Ojokoro Lagos"
                    className="w-full h-[400px] sm:h-[500px] object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-900/40 to-transparent" />
                </div>
                <div className="absolute -bottom-6 -left-6 sm:-left-10 bg-white rounded-xl shadow-xl p-5 max-w-[220px]">
                  <div className="flex items-center gap-2 mb-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm font-semibold text-gray-800">"Best hotel experience in Lagos!"</p>
                  <p className="text-xs text-gray-500 mt-1">— Verified Guest, Ijaiye</p>
                </div>
              </div>
            </div>
          </div>
        </section>

{/* ===== CAREERS / JOBS SECTION ===== */}
<section id="careers" className="py-20 lg:py-24 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-12 items-center">

      {/* Text Content */}
      <div
        id="careers-text"
        data-animate
        className={`transition-all duration-1000 ${
          isVisible["careers-text"]
            ? "opacity-100 translate-x-0"
            : "opacity-0 -translate-x-10"
        }`}
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="w-12 h-0.5 bg-amber-500" />
          <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">
            Careers at JJCapital
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-teal-900 mb-6 leading-tight">
          Grow Your Career With Us
        </h2>

        <p className="text-gray-600 leading-relaxed mb-5">
          At JJCapital Land Hotel & Suites, we believe great hospitality starts
          with great people. We're always looking for dedicated, friendly, and
          hardworking individuals who are passionate about creating memorable
          guest experiences.
        </p>

        <p className="text-gray-600 leading-relaxed mb-8">
          Whether you're experienced in hospitality or looking to grow your
          skills, explore our current job openings and discover an opportunity
          to become part of our team.
        </p>

        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 bg-teal-700 hover:bg-teal-800 text-white px-8 py-3.5 rounded-full font-semibold transition-all hover:shadow-lg hover:-translate-y-0.5"
        >
          See More
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      {/* Careers Highlight Card */}
      <div
        id="careers-card"
        data-animate
        className={`relative transition-all duration-1000 delay-300 ${
          isVisible["careers-card"]
            ? "opacity-100 translate-x-0 scale-100"
            : "opacity-0 translate-x-10 scale-95"
        }`}
      >
        <div className="bg-teal-900 rounded-2xl p-8 sm:p-10 text-white shadow-xl">

          <div className="w-14 h-14 bg-amber-500/20 rounded-xl flex items-center justify-center mb-6">
            <Heart className="w-7 h-7 text-amber-400" />
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold mb-4">
            Be Part of Something Special
          </h3>

          <p className="text-teal-100 leading-relaxed mb-8">
            Join a team that values teamwork, professionalism, excellent
            service, and personal growth. Help us make every guest's stay
            comfortable and memorable.
          </p>

          <div className="space-y-4">
            {[
              "Friendly and supportive work environment",
              "Opportunities to develop your skills",
              "Make a difference in guest experiences",
            ].map((item, index) => (
              <div
                key={index}
                className={`flex items-center gap-3 transition-all duration-700 ${
                  isVisible["careers-card"]
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-5"
                }`}
                style={{
                  transitionDelay: `${isVisible["careers-card"] ? 400 + index * 150 : 0}ms`,
                }}
              >
                <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <span className="text-teal-50 text-sm sm:text-base">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-teal-700">
            <p className="text-amber-400 font-semibold text-sm">
              Your next opportunity could start here.
            </p>
          </div>
        </div>

        {/* Decorative Accent */}
        <div className="absolute -bottom-3 -right-3 w-24 h-24 bg-amber-500/10 rounded-2xl -z-10" />
      </div>

    </div>
  </div>
</section>


        {/* ===== SERVICES SECTION ===== */}
        <section id="services" className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="w-12 h-0.5 bg-amber-500" />
                <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Amenities</span>
                <div className="w-12 h-0.5 bg-amber-500" />
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-teal-900 mb-4">
                Our Simple & Thoughtful Services
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Every detail is designed with your comfort in mind. Experience hospitality that feels like home at our hotel in Ojokoro Ijaiye, Lagos.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, i) => (
                <div
                  key={i}
                  data-animate
                  id={`service-${i}`}
                  className={`group bg-gray-50 hover:bg-teal-700 rounded-2xl p-6 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 ${isVisible[`service-${i}`] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    }`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className="w-14 h-14 bg-teal-100 group-hover:bg-white/20 rounded-xl flex items-center justify-center mb-4 transition-colors">
                    <div className="text-teal-700 group-hover:text-white transition-colors">
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-white mb-2 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 group-hover:text-teal-100 text-sm transition-colors">
                    {service.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Room Preview */}
            <div className="mt-20 grid lg:grid-cols-2 gap-12 items-center">
              <div
                id="room-preview"
                data-animate
                className={`relative transition-all duration-1000 cursor-pointer ${isVisible["room-preview"] ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                  }`}
                onMouseEnter={() => setImageHovered(true)}
                onMouseLeave={() => setImageHovered(false)}
                onClick={() => setImageHovered(prev => !prev)}
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={imageHovered ? "./room2.jpg" : "./jjcapital-land-hotel-room-air-conditioned-ijaiye.jpg"}
                    alt={imageHovered ? "JJCapital Hotel Deluxe Room Interior" : "JJCapital Hotel Standard Room with Air Conditioning"}
                    className="w-full h-[350px] sm:h-[450px] object-cover transition-all duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4">
                      <p className="text-sm text-gray-500 mb-1">Room Rates</p>
                      <p className="text-2xl font-bold text-teal-900">
                        ₦15,000 — ₦20,000 <span className="text-sm font-normal text-gray-500">/ night</span>
                      </p>
                    </div>
                  </div>
                </div>
                <p className="text-center text-sm text-gray-400 mt-3 italic">Hover (or tap) to see another room view</p>
              </div>

              <div
                id="room-text"
                data-animate
                className={`transition-all duration-1000 delay-200 ${isVisible["room-text"] ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
                  }`}
              >
                <h3 className="text-3xl sm:text-4xl font-bold text-teal-900 mb-6">
                  Rooms Designed for Rest
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Each of our 12 rooms is thoughtfully designed to provide the perfect balance of comfort and style.
                  With premium bedding, modern amenities, and a peaceful atmosphere, you'll wake up refreshed every morning at our Ijaiye hotel.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {["Air Conditioning", "Fresh Linens", "Daily Cleaning", "Free WiFi", "Flat Screen TV", "En-suite Bathroom"].map((feature, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-600" />
                      <span className="text-gray-700 text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-teal-700 font-semibold hover:text-teal-900 transition-colors"
                >
                  Check Availability
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ===== MENU SECTION ===== */}
        <section id="menu" className="py-20 lg:py-28 bg-teal-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="w-12 h-0.5 bg-amber-500" />
                <span className="text-amber-400 font-semibold text-sm uppercase tracking-wider">Dining</span>
                <div className="w-12 h-0.5 bg-amber-500" />
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                Our Meals & Prices
              </h2>
              <p className="text-teal-200 max-w-2xl mx-auto">
                Savor authentic Nigerian flavors crafted with love at our in-house restaurant in Ojokoro Ijaiye. Every dish tells a story of tradition and taste.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {meals.map((meal, i) => (
                <div
                  key={i}
                  data-animate
                  id={`meal-${i}`}
                  className={`group bg-teal-800/50 hover:bg-teal-800 border border-teal-700/50 rounded-2xl p-6 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 ${isVisible[`meal-${i}`] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    }`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                      {meal.name}
                    </h3>
                    {meal.tag && (
                      <span className="bg-amber-500/20 text-amber-400 text-xs font-semibold px-3 py-1 rounded-full">
                        {meal.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-teal-300 text-sm mb-4">{meal.desc}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-teal-700/50">
                    <span className="text-2xl font-bold text-white">{meal.price}</span>
                    <UtensilsCrossed className="w-5 h-5 text-teal-500 group-hover:text-amber-400 transition-colors" />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-teal-300 text-sm italic mb-6">
                * All meals come with a free bottle of water. Swallows are served with soup of the day.
              </p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-8 py-3.5 rounded-full font-semibold transition-all hover:shadow-xl"
              >
                <MessageCircle className="w-5 h-5" />
                Order Now on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* ===== TESTIMONIALS ===== */}
        <section id="reviews" className="py-20 lg:py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="w-12 h-0.5 bg-amber-500" />
                <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
                <div className="w-12 h-0.5 bg-amber-500" />
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-teal-900 mb-4">
                What Our Guests Say
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Real reviews from real guests who stayed at JJCapital Land Hotel in Ijaiye Ojokoro, Lagos.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  data-animate
                  id={`testimonial-${i}`}
                  className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 ${isVisible[`testimonial-${i}`] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    }`}
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  <Quote className="w-10 h-10 text-amber-200 mb-4" />
                  <p className="text-gray-700 leading-relaxed mb-6 italic">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center">
                      <span className="text-teal-700 font-bold text-sm">{t.author[0]}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{t.author}</p>
                      <p className="text-gray-500 text-xs">{t.location}</p>
                      <div className="flex gap-0.5 mt-1">
                        {[...Array(t.rating)].map((_, s) => (
                          <Star key={s} className="w-3 h-3 text-amber-400 fill-amber-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FAQ SECTION ===== */}
        <section id="faq" className="py-20 lg:py-28 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="w-12 h-0.5 bg-amber-500" />
                <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">FAQ</span>
                <div className="w-12 h-0.5 bg-amber-500" />
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-teal-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-600">
                Everything you need to know before booking your stay at JJCapital Land Hotel.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  data-animate
                  id={`faq-${i}`}
                  className={`border border-gray-200 rounded-xl overflow-hidden transition-all duration-500 ${isVisible[`faq-${i}`] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    }`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <button
                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-semibold text-gray-900 pr-4">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-teal-600 flex-shrink-0 transition-transform ${activeFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${activeFaq === i ? 'max-h-96' : 'max-h-0'}`}>
                    <p className="px-5 pb-5 text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== LOCATION SECTION ===== */}
        <section id="location" className="py-20 lg:py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="w-12 h-0.5 bg-amber-500" />
                <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Find Us</span>
                <div className="w-12 h-0.5 bg-amber-500" />
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-teal-900 mb-4">
                We Are Right Here
              </h2>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-gray-600">
                <span className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-teal-700" />
                  34 Oliyide Street, Ojokoro Ijaiye, Lagos, Nigeria
                </span>
                <span className="hidden sm:inline text-gray-300">|</span>
                <a href={`tel:${phoneNumber}`} className="flex items-center gap-2 hover:text-teal-700 transition-colors">
                  <Phone className="w-4 h-4" />
                  {phoneNumber}
                </a>
              </div>
            </div>

            <div
              id="map-container"
              data-animate
              className={`rounded-2xl overflow-hidden shadow-2xl border border-gray-200 transition-all duration-1000 ${isVisible["map-container"] ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
            >
              <MapContainer
                center={hotelLocation}
                zoom={15}
                style={{ height: '450px', width: '100%' }}
                className="z-0"
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                />
                <Marker position={hotelLocation}>
                  <Popup>
                    <div className="text-center">
                      <p className="font-bold text-teal-900">JJCapital Land Hotel & Suites</p>
                      <p className="text-sm text-gray-600">34 Oliyide Street, Ojokoro Ijaiye</p>
                      <p className="text-sm text-gray-600">Lagos, Nigeria</p>
                      <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="text-teal-600 text-sm font-semibold hover:underline mt-1 block">
                        Book via WhatsApp
                      </a>
                    </div>
                  </Popup>
                </Marker>
              </MapContainer>
            </div>

            {/* Nearby Attractions for Local SEO */}
            <div className="mt-12 grid md:grid-cols-3 gap-6">
              {[
                { title: "Near Ijaiye Market", desc: "Just 5 minutes from the bustling Ijaiye Market for shopping and local experiences." },
                { title: "Close to Ojokoro Road", desc: "Easy access to major Lagos roads for seamless travel across the city." },
                { title: "Accessible to Ikeja", desc: "20 minutes to Ikeja City Mall, Murtala Muhammed Airport, and business districts." },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <MapPin className="w-6 h-6 text-teal-600 mb-3" />
                  <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA BANNER ===== */}
        <section className="py-16 bg-teal-900">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Experience Lagos Hospitality at Its Finest?
            </h2>
            <p className="text-teal-200 mb-8 max-w-2xl mx-auto">
              Book your stay at JJCapital Land Hotel today. 12 beautiful rooms, exceptional service, and unforgettable memories await you in Ijaiye Ojokoro, Lagos.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full text-base font-bold transition-all hover:shadow-xl hover:scale-105"
              >
                <MessageCircle className="w-5 h-5" />
                Book via WhatsApp
              </a>
              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full text-base font-semibold transition-all border border-white/30"
              >
                <PhoneCall className="w-5 h-5" />
                Call {phoneNumber}
              </a>
            </div>
          </div>
        </section>

        {/* ===== FOOTER ===== */}
        <footer className="bg-teal-950 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-12 mb-12">
              <div className="md:col-span-1">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-6 h-6 text-amber-400" />
                  <span className="text-xl font-bold tracking-tight">JJCapital</span>
                </div>
                <p className="text-teal-300 text-sm leading-relaxed mb-4">
                  Your home away from home in Lagos. Experience comfort, serenity, and genuine Nigerian hospitality at our hotel in Ijaiye Ojokoro.
                </p>
                <div className="flex items-center gap-2 text-teal-300 text-sm">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  34 Oliyide Street, Ojokoro Ijaiye, Lagos, Nigeria
                </div>
              </div>

              <div>
                <h4 className="font-bold text-lg mb-4">Quick Links</h4>
                <div className="space-y-2">
                  {[
                    { label: "About", id: "about" },
                    { label: "Services", id: "services" },
                    { label: "Menu", id: "menu" },
                    { label: "Reviews", id: "reviews" },
                    { label: "Location", id: "location" },
                    { label: "FAQ", id: "faq" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className="block text-teal-300 hover:text-amber-400 text-sm transition-colors"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
  <Link
  to="/jobs"
  className="text-teal-300 hover:text-amber-500 transition-colors"
>
  Careers / Jobs
</Link>
              </div>

              <div>
                <h4 className="font-bold text-lg mb-4">Services</h4>
                <div className="space-y-2">
                  {["Hotel Rooms", "Restaurant & Bar", "Laundry Service", "Event Hosting", "Airport Pickup", "24/7 Security"].map((item) => (
                    <span key={item} className="block text-teal-300 text-sm">{item}</span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-lg mb-4">Contact Us</h4>
                <div className="space-y-3">
                  <a
                    href={`tel:${phoneNumber}`}
                    className="flex items-center gap-3 text-teal-300 hover:text-amber-400 text-sm transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 text-amber-400" />
                    {phoneNumber}
                  </a>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-teal-300 hover:text-amber-400 text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-amber-400" />
                    WhatsApp Booking
                  </a>
                  <p className="flex items-center gap-3 text-teal-300 text-sm">
                    <Clock className="w-4 h-4 text-amber-400" />
                    Open 24/7, 365 Days
                  </p>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all mt-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-teal-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-teal-400 text-sm">
                © {new Date().getFullYear()} JJCapital Land Hotel & Suites. All rights reserved.
              </p>
              <div className="flex items-center gap-6 text-sm text-teal-400">
                <span>Hotel in Ijaiye Ojokoro, Lagos</span>
                <span>|</span>
                <span>Affordable Luxury</span>
                <span>|</span>
                <span>24/7 Power</span>
              </div>
            </div>
          </div>
        </footer>


      </div>
    </>
  );
};

export default Home;
