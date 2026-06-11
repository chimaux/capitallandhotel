import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { ChevronLeft, ChevronRight, Star, Wifi, Coffee, Shield, Clock, UtensilsCrossed, Shirt, Phone, MapPin, Quote, ChevronDown, PhoneCall, MessageCircle, Sparkles, BedDouble, Waves, Heart } from "lucide-react";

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

  const slides = [
    {
      image: "./heroImage1.jpg",
      title: "Escape to Serenity",
      subtitle: "No meetings, just massages. Your perfect getaway in Lagos.",
      highlight: "JJCapital — where your OOO reply finally makes sense.",
    },
    {
      image: "./heroImage2.jpg",
      title: "Flavorful Retreat",
      subtitle: "No WiFi password, no stress — just Afang soup bold enough to reboot your soul.",
      highlight: null,
    },
    {
      image: "./heroImage3.jpg",
      title: "Love in Every Stay",
      subtitle: "Frequent happy couples turning every day into a love fest.",
      highlight: "Because true love is our favorite token of joy.",
    },
    {
      image: "./heroImage4.jpg",
      title: "Pure Tranquility",
      subtitle: "Serenity so smooth, even your thoughts exhale.",
      highlight: "Relaxation isn't a luxury — it's the baseline here.",
    },
  ];

  const services = [
    { icon: <Clock className="w-6 h-6" />, title: "24/7 Power", desc: "Uninterrupted electricity supply" },
    { icon: <BedDouble className="w-6 h-6" />, title: "Comfy Rooms", desc: "12 air-conditioned rooms with fresh linens" },
    { icon: <Coffee className="w-6 h-6" />, title: "Daily Breakfast", desc: "Complimentary morning meal" },
    { icon: <Phone className="w-6 h-6" />, title: "Always Open", desc: "24/7 front desk support" },
    { icon: <Waves className="w-6 h-6" />, title: "Bar Service", desc: "Cold drinks & tasty snacks" },
    { icon: <UtensilsCrossed className="w-6 h-6" />, title: "Home Cooking", desc: "Hearty local dishes made to order" },
    { icon: <Shirt className="w-6 h-6" />, title: "Fresh Laundry", desc: "Quick cleaning service available" },
    { icon: <Shield className="w-6 h-6" />, title: "Peace of Mind", desc: "Secure premises with CCTV" },
  ];

  const meals = [
    { name: "Jollof Rice", price: "₦3,500", desc: "with chicken/fish | ₦2,500 veg", tag: "Popular" },
    { name: "Pounded Yam", price: "₦4,500", desc: "with egusi/ogbono + assorted meat", tag: "Chef's Pick" },
    { name: "Egusi Soup", price: "₦4,000", desc: "with fufu/semo + fish/meat", tag: null },
    { name: "Pepper Soup", price: "₦5,000", desc: "goat meat | ₦6,500 catfish", tag: "Spicy" },
    { name: "White Rice & Stew", price: "₦3,200", desc: "beef | ₦3,500 chicken", tag: null },
    { name: "Eba & Okra Soup", price: "₦3,500", desc: "with stockfish/offals", tag: null },
    { name: "Small Chops Platter", price: "₦3,000", desc: "spring rolls, puff-puff, samosas", tag: "Snack" },
  ];

  const testimonials = [
    {
      text: "The most peaceful stay I've had in Lagos. The staff treated us like family, and the Afang soup was unforgettable!",
      author: "Chioma O.",
      rating: 5,
    },
    {
      text: "Clean, secure, and incredibly affordable. JJCapital is now my go-to hotel whenever I'm in Ijaiye.",
      author: "Emeka N.",
      rating: 5,
    },
    {
      text: "The room was spotless, breakfast was delicious, and the bar had great vibes. 10/10 would recommend!",
      author: "Adebola T.",
      rating: 5,
    },
  ];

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
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      {/* ===== NAVIGATION ===== */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-amber-600" />
              <span className="text-xl font-bold text-teal-900 tracking-tight">JJCapital</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              {["About", "Services", "Menu", "Location"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-sm font-medium text-gray-600 hover:text-teal-700 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
            <a
              href="https://wa.me/+2349072027229"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 bg-teal-700 hover:bg-teal-800 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:shadow-lg"
            >
              <PhoneCall className="w-4 h-4" />
              Book Now
            </a>
          </div>
        </div>
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section className="relative h-screen min-h-[600px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
          </div>
        ))}

        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center justify-center px-4">
          <div className="text-center max-w-3xl">
            <div className="mb-6 flex justify-center">
              <div className="flex items-center gap-1 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span className="text-white/90 text-sm font-medium">Top Rated Hotel in Ijaiye Ojokoro</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
              {slides[currentSlide].title}
            </h1>
            <p className="text-lg sm:text-xl text-white/90 mb-4 max-w-2xl mx-auto leading-relaxed">
              {slides[currentSlide].subtitle}
            </p>
            {slides[currentSlide].highlight && (
              <p className="text-amber-400 font-semibold text-lg mb-8">
                {slides[currentSlide].highlight}
              </p>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <a
                href="https://wa.me/+2349072027229"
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
          </div>
        </div>

        {/* Slide Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 sm:w-14 sm:h-14 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110 border border-white/20"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 sm:w-14 sm:h-14 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110 border border-white/20"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-500 ${
                index === currentSlide
                  ? "w-8 bg-amber-400"
                  : "w-2 bg-white/50 hover:bg-white/80"
              }`}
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
      <section className="bg-teal-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "12", label: "Beautiful Rooms" },
              { value: "₦12k", label: "Starting Price" },
              { value: "24/7", label: "Power Supply" },
              { value: "100%", label: "Guest Satisfaction" },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="text-2xl sm:text-3xl font-bold text-amber-400">{stat.value}</span>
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
              className={`transition-all duration-1000 ${
                isVisible["about-text"] ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
              }`}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-12 h-0.5 bg-amber-500" />
                <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">About Us</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-teal-900 mb-6 leading-tight">
                JJCapital Land Hotel
              </h2>
              <p className="text-lg text-amber-600 font-medium mb-4">
                Welcome to JJCapital Land Hotel — Ijaiye Ojokoro, Lagos. A Hidden Gem of Serenity & Style!
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Escape the hustle of Lagos and unwind in tranquil luxury where exceptional service meets affordability. 
                With 12 beautifully appointed rooms, a vibrant bar, and a homely kitchen serving delicious meals, 
                we offer a personalized retreat designed for comfort and relaxation.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  "Intimate & Peaceful — Only 12 rooms means exclusive attention for every guest",
                  "Exceptional Service — From check-in to check-out, we treat you like family",
                  "Tasty Bites & Sips — Local & continental dishes and refreshing drinks",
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
                href="https://wa.me/+2349072027229"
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
              className={`relative transition-all duration-1000 delay-300 ${
                isVisible["about-image"] ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
              }`}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="./building.jpg"
                  alt="JJCapital Land Hotel Building"
                  className="w-full h-[400px] sm:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/40 to-transparent" />
              </div>
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 sm:-left-10 bg-white rounded-xl shadow-xl p-5 max-w-[200px]">
                <div className="flex items-center gap-2 mb-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm font-semibold text-gray-800">"Best hotel experience in Lagos!"</p>
                <p className="text-xs text-gray-500 mt-1">— Verified Guest</p>
              </div>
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
              Every detail is designed with your comfort in mind. Experience hospitality that feels like home.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <div
                key={i}
                data-animate
                id={`service-${i}`}
                className={`group bg-gray-50 hover:bg-teal-700 rounded-2xl p-6 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 ${
                  isVisible[`service-${i}`] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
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
              className={`relative transition-all duration-1000 ${
                isVisible["room-preview"] ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
              }`}
              onMouseEnter={() => setImageHovered(true)}
              onMouseLeave={() => setImageHovered(false)}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={imageHovered ? "./room2.jpg" : "./room.jpg"}
                  alt="Hotel Room"
                  className="w-full h-[350px] sm:h-[450px] object-cover transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-sm text-gray-500 mb-1">Room Rates</p>
                    <p className="text-2xl font-bold text-teal-900">
                      ₦12,000 — ₦15,000 <span className="text-sm font-normal text-gray-500">/ night</span>
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-center text-sm text-gray-400 mt-3 italic">Hover to see another room view</p>
            </div>

            <div
              id="room-text"
              data-animate
              className={`transition-all duration-1000 delay-200 ${
                isVisible["room-text"] ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
              }`}
            >
              <h3 className="text-3xl sm:text-4xl font-bold text-teal-900 mb-6">
                Rooms Designed for Rest
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Each of our 12 rooms is thoughtfully designed to provide the perfect balance of comfort and style. 
                With premium bedding, modern amenities, and a peaceful atmosphere, you'll wake up refreshed every morning.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {["Air Conditioning", "Fresh Linens", "Daily Cleaning", "Free WiFi"].map((feature, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-amber-500" />
                    <span className="text-gray-700 text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              <a
                href="https://wa.me/+2349072027229"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-teal-700 font-semibold hover:text-teal-900 transition-colors"
              >
                Check Availability
                <ChevronRight className="w-4 h-4" />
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
              Savor authentic Nigerian flavors crafted with love. Every dish tells a story of tradition and taste.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {meals.map((meal, i) => (
              <div
                key={i}
                data-animate
                id={`meal-${i}`}
                className={`group bg-teal-800/50 hover:bg-teal-800 border border-teal-700/50 rounded-2xl p-6 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 ${
                  isVisible[`meal-${i}`] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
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
              href="https://wa.me/+2349072027229"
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
      <section className="py-20 lg:py-28 bg-gray-50">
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
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div
                key={i}
                data-animate
                id={`testimonial-${i}`}
                className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 ${
                  isVisible[`testimonial-${i}`] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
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
                    <div className="flex gap-0.5">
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

      {/* ===== LOCATION SECTION ===== */}
      <section id="location" className="py-20 lg:py-28 bg-white">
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
            <div className="flex items-center justify-center gap-2 text-gray-600">
              <MapPin className="w-5 h-5 text-teal-700" />
              <p className="text-lg">34 Oliyide Street, Ojokoro Ijaiye, Lagos, Nigeria</p>
            </div>
          </div>

          <div
            id="map-container"
            data-animate
            className={`rounded-2xl overflow-hidden shadow-2xl border border-gray-200 transition-all duration-1000 ${
              isVisible["map-container"] ? "opacity-100 scale-100" : "opacity-0 scale-95"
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
                    <p className="text-sm text-gray-600">34 Oliyide Street, Lagos</p>
                  </div>
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-teal-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-6 h-6 text-amber-400" />
                <span className="text-xl font-bold tracking-tight">JJCapital</span>
              </div>
              <p className="text-teal-300 text-sm leading-relaxed">
                Your home away from home in Lagos. Experience comfort, serenity, and genuine Nigerian hospitality.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Quick Links</h4>
              <div className="space-y-2">
                {["About", "Services", "Menu", "Location"].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="block text-teal-300 hover:text-amber-400 text-sm transition-colors"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Contact Us</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-teal-300 text-sm">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  34 Oliyide Street, Ojokoro Ijaiye, Lagos
                </div>
                <a
                  href="https://wa.me/+2349072027229"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-teal-300 hover:text-amber-400 text-sm transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-amber-400" />
                  +234 907 202 7229
                </a>
                <a
                  href="https://wa.me/+2349072027229"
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
          <div className="border-t border-teal-800 pt-8 text-center">
            <p className="text-teal-400 text-sm">
              © {new Date().getFullYear()} JJCapital Land Hotel. All rights reserved. Crafted with care in Lagos.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;