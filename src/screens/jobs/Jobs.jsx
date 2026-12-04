
import { useState, useEffect } from "react";
import {
  FaHotel,
  FaBriefcase,
  FaClock,
  FaMapMarkerAlt,
  FaArrowRight,
  FaChevronDown,
  FaCheckCircle,
  FaUsers,
  FaWhatsapp,
  FaArrowLeft,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

// ==========================================
// WHATSAPP CONFIGURATION
// ==========================================

const whatsappNumber = "2349072027229";

const getWhatsAppLink = (message) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

// ==========================================
// JOB CONFIGURATION
// ==========================================

const jobs = [
  {
    id: 1,
    title: "Receptionist",
    department: "Front Office",
    openings: 1,
    employmentType: "Full-time",
    location: "Capital Land Hotel",
    experience: "0",
    summary:
      "We are looking for a friendly, organised and professional female receptionist to welcome guests and manage front desk operations.",
    description:
      "The Receptionist will be the first point of contact for guests, ensuring a warm welcome and a smooth check-in and check-out experience. The successful candidate should have excellent communication and customer service skills.",
    responsibilities: [
      "Welcome guests and visitors in a friendly and professional manner.",
      "Manage guest check-in and check-out procedures.",
      "Answer phone calls, respond to enquiries and direct calls appropriately.",
      "Handle reservations, bookings and guest requests.",
      "Maintain accurate guest records and front desk documentation.",
      "Coordinate with housekeeping and other hotel departments.",
      "Resolve guest complaints professionally and promptly.",
    ],
    requirements: [
      "Good communication and interpersonal skills.",
      "Previous hotel or customer service experience is an advantage.",
      "Excellent organisational and multitasking abilities.",
      "Professional appearance and a customer-focused attitude.",
      "Ability to work flexible shifts, including weekends.",
    ],
    qualifications: "Minimum of secondary school education.",
  },
  {
    id: 2,
    title: "Housekeeper",
    department: "Housekeeping",
    openings: 2,
    employmentType: "Full-time",
    location: "Capital Land Hotel",
    experience: "Previous housekeeping experience is an advantage",
    summary:
      "We are recruiting two male housekeepers to maintain clean, comfortable and welcoming guest rooms and hotel facilities.",
    description:
      "The Housekeeper will be responsible for maintaining the cleanliness, presentation and hygiene of guest rooms and designated hotel areas. We are looking for hardworking, reliable and detail-oriented individuals who take pride in maintaining high cleanliness standards.",
    responsibilities: [
      "Clean and prepare guest rooms according to hotel standards.",
      "Change bed linen, towels and other room supplies.",
      "Clean bathrooms, floors, furniture and other surfaces.",
      "Restock toiletries and essential guest amenities.",
      "Report maintenance issues and damaged items.",
      "Maintain housekeeping equipment and cleaning supplies.",
      "Follow hotel hygiene, safety and cleaning procedures.",
      "Respect guest privacy and hotel property.",
    ],
    requirements: [
      "Good attention to detail and cleanliness.",
      "Ability to work independently and as part of a team.",
      "Physically capable of performing housekeeping duties.",
      "Honesty, reliability and good time management.",
      "Previous hotel housekeeping experience is an advantage.",
      "Willingness to work shifts, including weekends.",
    ],
    qualifications: "Minimum of secondary school education.",
  },
];

// ==========================================
// JOB CARD COMPONENT
// ==========================================

function JobCard({ job }) {
  const [expanded, setExpanded] = useState(false);

  const applyMessage = `Hello Capital Land Hotel, I am interested in applying for the ${job.title} position. Please share more information about the application process.`;

  const applyLink = getWhatsAppLink(applyMessage);

  const toggleExpanded = () => {
    setExpanded((prev) => !prev);
  };

  return (
    <article className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
          <div className="flex gap-4">
            <div className="w-14 h-14 shrink-0 rounded-xl bg-teal-50 flex items-center justify-center">
              <FaBriefcase className="text-teal-700 text-xl" />
            </div>

            <div>
              <span className="text-xs font-semibold tracking-wider uppercase text-teal-700">
                {job.department}
              </span>

              <h2 className="text-2xl font-bold text-gray-900 mt-1">
                {job.title}
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                {job.summary}
              </p>
            </div>
          </div>

          <span className="shrink-0 self-start bg-teal-50 text-teal-800 text-xs font-semibold px-4 py-2 rounded-full">
            {job.openings} {job.openings === 1 ? "Opening" : "Openings"}
          </span>
        </div>

        {/* Job Information */}
        <div className="flex flex-wrap gap-x-6 gap-y-3 mt-6 text-sm text-gray-500">
          <span className="flex items-center gap-2">
            <FaClock className="text-teal-700" />
            {job.employmentType}
          </span>

          <span className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-teal-700" />
            {job.location}
          </span>

          <span className="flex items-center gap-2">
            <FaUsers className="text-teal-700" />
            {job.experience}
          </span>
        </div>

        {/* Expandable Job Details */}
        <div className="border-t border-gray-100 mt-6 pt-5">
          <button
            type="button"
            onClick={toggleExpanded}
            className="flex items-center justify-between w-full text-left font-semibold text-gray-800 hover:text-teal-700 transition-colors"
            aria-expanded={expanded}
          >
            <span>
              {expanded ? "Hide job details" : "View job description"}
            </span>

            <FaChevronDown
              className={`transition-transform duration-300 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>

          {expanded && (
            <div className="mt-6 space-y-6">
              {/* Description */}
              <div>
                <h3 className="font-bold text-gray-900 mb-2">
                  Job Description
                </h3>

                <p className="text-gray-600 text-sm leading-7">
                  {job.description}
                </p>
              </div>

              {/* Responsibilities */}
              <div>
                <h3 className="font-bold text-gray-900 mb-3">
                  Key Responsibilities
                </h3>

                <ul className="space-y-3">
                  {job.responsibilities.map((item, index) => (
                    <li
                      key={index}
                      className="flex gap-3 text-sm text-gray-600 leading-6"
                    >
                      <FaCheckCircle className="text-teal-700 shrink-0 mt-1" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Requirements */}
              <div>
                <h3 className="font-bold text-gray-900 mb-3">
                  Requirements
                </h3>

                <ul className="space-y-3">
                  {job.requirements.map((item, index) => (
                    <li
                      key={index}
                      className="flex gap-3 text-sm text-gray-600 leading-6"
                    >
                      <FaCheckCircle className="text-teal-700 shrink-0 mt-1" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Qualifications */}
              <div>
                <h3 className="font-bold text-gray-900 mb-2">
                  Educational Qualification
                </h3>

                <p className="text-sm text-gray-600">
                  {job.qualifications}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Application Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <a
            href={applyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-teal-700 hover:bg-teal-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            <FaWhatsapp className="text-xl" />
            Apply via WhatsApp
          </a>

          <button
            type="button"
            onClick={toggleExpanded}
            className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        </div>
      </div>
    </article>
  );
}

// ==========================================
// MAIN JOBS PAGE
// ==========================================

export default function Jobs() {
  const location = useLocation();

  // Automatically scroll to the top when entering this page.
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [location.pathname]);

  const generalApplicationMessage =
    "Hello Capital Land Hotel, I am interested in your current job vacancies. Please share more information about the application process.";

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-[#18251f] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-20 -top-20 w-96 h-96 border border-white rounded-full" />
          <div className="absolute -right-10 -top-10 w-72 h-72 border border-white rounded-full" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <div className="max-w-3xl">
            <Link to="/">
              <div className="flex items-center gap-2 text-teal-200 text-sm font-semibold uppercase tracking-widest mb-5">
                <FaArrowLeft />
                <FaHotel />
                Capital Land Hotel
              </div>
            </Link>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Build Your Career
              <span className="block text-teal-300">
                With Us.
              </span>
            </h1>

            <p className="text-teal-50 text-base md:text-lg leading-8 mt-6 max-w-2xl">
              Be part of a team committed to excellent hospitality,
              exceptional guest experiences and outstanding service.
              Explore our current opportunities and take the next
              step in your career with Capital Land Hotel.
            </p>

            <a
              href="#available-jobs"
              className="inline-flex items-center gap-3 mt-9 bg-teal-700 hover:bg-teal-500 text-white font-semibold px-7 py-4 rounded-lg transition-colors"
            >
              Explore Opportunities
              <FaArrowRight />
            </a>
          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section
        id="available-jobs"
        className="max-w-7xl mx-auto px-6 md:px-10 py-20"
      >
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-teal-700 font-semibold text-sm uppercase tracking-widest">
            Join Our Team
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Current Job Openings
          </h2>

          <p className="text-gray-500 mt-4 leading-7">
            Discover opportunities to grow professionally while
            contributing to a welcoming and memorable guest experience.
          </p>
        </div>

        {/* Job Statistics */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <div className="bg-white border border-gray-200 rounded-xl px-6 py-4 text-center">
            <p className="text-2xl font-bold text-gray-900">
              {jobs.length}
            </p>
            <p className="text-sm text-gray-500">
              Job Roles
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl px-6 py-4 text-center">
            <p className="text-2xl font-bold text-gray-900">
              {jobs.reduce((total, job) => total + job.openings, 0)}
            </p>
            <p className="text-sm text-gray-500">
              Available Positions
            </p>
          </div>
        </div>

        {/* Job Listings */}
        <div className="max-w-4xl mx-auto space-y-6">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>

      {/* Application CTA */}
      <section className="bg-[#18251f] text-white">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <FaWhatsapp className="text-teal-300 text-4xl mx-auto mb-5" />

          <h2 className="text-3xl font-bold">
            Ready to Join Our Team?
          </h2>

          <p className="text-teal-50 mt-4 leading-7 max-w-xl mx-auto">
            If you are passionate about hospitality and delivering
            excellent service, we would love to hear from you.
          </p>

          <a
            href={getWhatsAppLink(generalApplicationMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 mt-8 bg-teal-700 hover:bg-teal-500 px-7 py-4 rounded-lg font-semibold transition-colors"
          >
            <FaWhatsapp className="text-xl" />
            Apply via WhatsApp
            <FaArrowRight />
          </a>
        </div>
      </section>
    </main>
  );
}
