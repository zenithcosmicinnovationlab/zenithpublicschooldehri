"use client";

import Link from "next/link";
import { useState } from "react";

interface Achievement {
  id: string;
  title: string;
  icon: string;
  gradient: string;
  description: string;
  items: string[];
}

const achievementData: Achievement[] = [
  {
    id: "academic",
    title: "Academic Results",
    icon: "📚",
    gradient: "from-blue-600 to-cyan-500",
    description: "Consistent performance and conceptual excellence across all classes",
    items: [
      "Strong results in unit tests and periodic assessments",
      "Comprehensive half-yearly and annual examinations",
      "Focus on conceptual clarity and skill development",
      "Regular progress monitoring and parent engagement",
      "Merit-based scholarships for top performers",
      "Advanced learning resources and digital tools",
    ],
  },
  {
    id: "sports",
    title: "Sports Participation",
    icon: "🏆",
    gradient: "from-amber-600 to-orange-500",
    description: "Physical fitness and team building through diverse sports programs",
    items: [
      "Chess and strategic board games",
      "Carrom and indoor games tournaments",
      "Volleyball and team sports competitions",
      "Kabaddi and traditional sports activities",
      "Badminton and racquet sports",
      "Annual Sports Day with inter-class competitions",
    ],
  },
  {
    id: "cultural",
    title: "Cultural Events",
    icon: "🎭",
    gradient: "from-rose-600 to-pink-500",
    description: "Celebration of heritage, creativity, and student talent",
    items: [
      "Republic Day and Independence Day observances",
      "Saraswati Puja and cultural ceremonies",
      "Annual Day celebrations and performances",
      "Exhibition Day showcasing student projects",
      "Inter-class competitions and talent shows",
      "Cultural awareness and community participation",
    ],
  },
  {
    id: "innovation",
    title: "Innovation & Skills",
    icon: "💡",
    gradient: "from-purple-600 to-indigo-500",
    description: "Digital literacy and 21st century skills development",
    items: [
      "Computer lab with IT-enabled learning",
      "Digital resource integration in curriculum",
      "Hands-on practical experience and projects",
      "Science fair and innovation exhibitions",
      "Tech-enabled classroom teaching methods",
      "Coding and digital literacy programs",
    ],
  },
];

const timelineEvents = [
  { year: "2024", event: "Top academic performers scholarship scheme launched", icon: "🎓" },
  { year: "2023", event: "Annual exhibition hosted with 100+ student projects", icon: "🖼️" },
  { year: "2022", event: "Sports tournaments expanded to 15+ disciplines", icon: "🏅" },
  { year: "2021", event: "Digital learning platform implementation begun", icon: "💻" },
];

export default function AchievementsPageClient() {
  const [activeTab, setActiveTab] = useState("academic");

  const activeAchievement = achievementData.find((item) => item.id === activeTab);

  return (
    <>
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-zenith-primary via-blue-700 to-purple-700 py-16 lg:py-24">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
        </div>

        <div className="container-custom relative z-10 text-center">
          <div className="mb-6 inline-block">
            <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm border border-white/30">
              ✨ Pride & Excellence
            </span>
          </div>
          <h1 className="heading-xl text-white">Achievements & Milestones</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90">
            Celebrating academic excellence, sports achievement, cultural vibrancy, and innovation that define
            Zenith Public School.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="section-padding bg-white">
        <div className="container-custom max-w-5xl space-y-16">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { number: "100%", label: "Student Participation" },
              { number: "50+", label: "Annual Events" },
              { number: "15+", label: "Sports Disciplines" },
              { number: "12+", label: "Cultural Programs" },
            ].map((stat, i) => (
              <div
                key={i}
                className="group rounded-2xl border border-gray-100 bg-gradient-to-br from-gray-50 to-white p-6 text-center shadow-sm transition-all duration-300 hover:shadow-lg hover:border-zenith-primary/30"
              >
                <div className="bg-gradient-to-r from-zenith-primary to-blue-600 bg-clip-text text-3xl font-bold text-transparent">
                  {stat.number}
                </div>
                <div className="mt-2 text-sm font-medium text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Introduction */}
          <section className="rounded-3xl border border-gray-100 bg-gradient-to-br from-slate-50/50 to-white p-8 lg:p-10">
            <h2 className="heading-lg text-zenith-primary">Our Commitment to Excellence</h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              At Zenith Public School, we believe achievement extends far beyond academics. We foster holistic
              growth through structured programs in academics, sports, culture, and innovation. Every student is
              encouraged to discover their potential and excel in their chosen areas.
            </p>
          </section>

          {/* Tabbed Achievement Categories */}
          <section>
            {/* Tabs */}
            <div className="mb-8 flex flex-wrap gap-3">
              {achievementData.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveTab(category.id)}
                  className={`group relative overflow-hidden rounded-full px-6 py-3 font-semibold transition-all duration-300 ${
                    activeTab === category.id
                      ? `bg-gradient-to-r ${category.gradient} text-white shadow-lg`
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <span className="mr-2">{category.icon}</span>
                  {category.title}
                </button>
              ))}
            </div>

            {/* Active Tab Content */}
            {activeAchievement && (
              <div className="overflow-hidden rounded-3xl border border-gray-100 bg-gradient-to-br from-white to-slate-50/30 shadow-xl">
                <div className="relative p-8 lg:p-12">
                  {/* Background gradient */}
                  <div className={`absolute inset-0 opacity-5 bg-gradient-to-br ${activeAchievement.gradient}`} />

                  <div className="relative z-10">
                    <div className="flex items-start gap-6">
                      <div
                        className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${activeAchievement.gradient} text-4xl shadow-lg`}
                      >
                        {activeAchievement.icon}
                      </div>
                      <div className="flex-1">
                        <h3
                          className={`heading-md bg-gradient-to-r ${activeAchievement.gradient} bg-clip-text text-transparent`}
                        >
                          {activeAchievement.title}
                        </h3>
                        <p className="mt-2 text-gray-600">{activeAchievement.description}</p>
                      </div>
                    </div>

                    {/* Achievement Items */}
                    <div className="mt-10 grid gap-4 sm:grid-cols-2">
                      {activeAchievement.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="group flex gap-4 rounded-2xl bg-white/50 p-5 border border-gray-100 transition-all duration-300 hover:shadow-md hover:border-gray-200 hover:bg-white"
                        >
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${activeAchievement.gradient} text-white font-bold text-sm`}
                          >
                            ✓
                          </div>
                          <div className="flex flex-col justify-center">
                            <p className="font-semibold text-gray-900">{item}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Timeline Section */}
          <section>
            <h2 className="heading-lg mb-10 text-center text-zenith-primary">Journey of Excellence</h2>
            <div className="relative space-y-8">
              {/* Vertical line */}
              <div className="absolute left-6 top-0 hidden h-full w-1 bg-gradient-to-b from-zenith-primary to-blue-400 lg:block sm:left-8" />

              {timelineEvents.map((event, idx) => (
                <div key={idx} className="relative flex gap-6 lg:gap-8">
                  {/* Timeline dot */}
                  <div className="relative flex shrink-0 items-center justify-center">
                    <div className="h-16 w-16 rounded-full bg-gradient-to-br from-zenith-primary to-blue-500 flex items-center justify-center text-2xl shadow-lg ring-4 ring-white">
                      {event.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col justify-center rounded-2xl border border-gray-100 bg-gradient-to-br from-white to-slate-50/50 p-6 shadow-sm transition-all duration-300 hover:shadow-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-zenith-primary ring-2 ring-zenith-primary/20 rounded-full px-3 py-1 bg-zenith-primary/5">
                        {event.year}
                      </span>
                      <h3 className="font-semibold text-gray-900">{event.event}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recognition Section */}
          <section className="rounded-3xl border border-gray-100 bg-gradient-to-br from-slate-50 to-white p-8 lg:p-10">
            <h2 className="heading-lg mb-8 text-zenith-primary">Recognition & Awards</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                "Merit scholarships for top academic performers",
                "Championship trophies in inter-school sports",
                "Exhibition awards for science projects",
                "Cultural performance appreciation certificates",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex gap-4 rounded-2xl bg-white/50 p-6 border border-gray-100 transition-all duration-300 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 text-xl">
                    🏅
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="font-semibold text-gray-900">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="rounded-3xl border border-gray-100 bg-gradient-to-br from-zenith-primary via-blue-600 to-purple-600 p-8 lg:p-12 text-center text-white shadow-xl">
            <h2 className="heading-lg">Join Our Community of Achievers</h2>
            <p className="mx-auto mt-4 max-w-2xl text-white/90">
              Be part of a school that nurtures excellence across academics, sports, culture, and innovation.
            </p>
            <Link
              href="/admissions"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white text-zenith-primary px-8 py-4 font-semibold transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              Apply Now
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </section>

          {/* Gallery Link */}
          <section className="rounded-3xl border border-gray-100 bg-gradient-to-br from-slate-50 to-white p-8 text-center">
            <h2 className="heading-md mb-4 text-zenith-primary">See Our Achievements in Action</h2>
            <p className="mb-6 text-gray-600">Browse through photos from our events, competitions, and celebrations.</p>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-zenith-primary to-blue-600 text-white px-8 py-3 font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              View Gallery
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </Link>
          </section>
        </div>
      </div>
    </>
  );
}