"use client";

import Link from "next/link";
import { useState } from "react";

const achievementCategories = [
  {
    id: "academics",
    title: "Academic Excellence",
    icon: "📚",
    highlight: "Consistent High Performance",
    achievements: [
      "Strong results across all classes",
      "Monthly unit tests with progress tracking",
      "Half-yearly and annual examinations",
      "Conceptual learning & skill development",
    ],
    color: "from-blue-600 to-cyan-500",
    lightBg: "bg-blue-50",
    borderColor: "border-blue-200",
  },
  {
    id: "sports",
    title: "Sports & Fitness",
    icon: "🏆",
    highlight: "Physical Excellence",
    achievements: [
      "Chess, Carrom & Board Games",
      "Volleyball, Kabaddi & Badminton",
      "Team sports tournaments",
      "Active participation & wellness",
    ],
    color: "from-amber-600 to-orange-500",
    lightBg: "bg-amber-50",
    borderColor: "border-amber-200",
  },
  {
    id: "cultural",
    title: "Cultural & Creative",
    icon: "🎭",
    highlight: "Talent & Expression",
    achievements: [
      "Republic Day & Independence Day celebrations",
      "Saraswati Puja & Annual Day events",
      "Sports Day & Exhibition Day showcases",
      "Confidence building through participation",
    ],
    color: "from-rose-600 to-pink-500",
    lightBg: "bg-rose-50",
    borderColor: "border-rose-200",
  },
];

const stats = [
  { value: "100%", label: "Student Participation" },
  { value: "50+", label: "Annual Events" },
  { value: "15+", label: "Sports Disciplines" },
  { value: "12+", label: "Cultural Programs" },
];

export default function AchievementsSection() {
  const [activeCategory, setActiveCategory] = useState("academics");

  const activeItem = achievementCategories.find((item) => item.id === activeCategory);

  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      {/* Background decorative elements */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-gradient-to-tr from-cyan-200 via-blue-200 to-purple-200 blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-block">
            <span className="rounded-full bg-gradient-to-r from-zenith-secondary to-blue-500 px-4 py-2 text-sm font-semibold text-white">
              ✨ Our Milestones
            </span>
          </div>
          <h2 className="heading-lg bg-gradient-to-r from-zenith-primary via-blue-600 to-purple-600 bg-clip-text text-transparent">
            Achievements & Milestones
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-600">
            Academic excellence, sports participation, and vibrant cultural celebration shape our students' growth.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mb-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="group rounded-2xl border border-white/40 bg-white/50 backdrop-blur-sm p-6 text-center shadow-lg transition-all duration-300 hover:shadow-xl hover:bg-white/80"
            >
              <div className="bg-gradient-to-r from-zenith-secondary to-blue-500 bg-clip-text text-3xl font-bold text-transparent">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-medium text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Category Tabs */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {achievementCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`group relative rounded-full px-6 py-3 font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                  : "bg-white/50 text-gray-700 border border-gray-200 hover:bg-white/80 backdrop-blur-sm"
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.title}
              {activeCategory === category.id && (
                <div className="absolute inset-0 rounded-full bg-gradient-to-r opacity-20 blur" />
              )}
            </button>
          ))}
        </div>

        {/* Active Category Card */}
        {activeItem && (
          <div className="relative overflow-hidden rounded-3xl border border-white/40 bg-gradient-to-br from-white/50 to-white/30 backdrop-blur-md shadow-2xl">
            {/* Gradient background overlay */}
            <div
              className={`absolute inset-0 opacity-10 bg-gradient-to-br ${activeItem.color}`}
              aria-hidden
            />

            <div className="relative grid gap-8 p-8 lg:grid-cols-2 lg:p-12">
              {/* Left side - Icon and title */}
              <div className="flex flex-col justify-center">
                <div
                  className={`mb-6 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${activeItem.color}`}
                >
                  <span className="text-4xl">{activeItem.icon}</span>
                </div>
                <h3 className={`heading-md bg-gradient-to-r ${activeItem.color} bg-clip-text text-transparent`}>
                  {activeItem.title}
                </h3>
                <p className="mt-3 text-lg font-semibold text-gray-700">{activeItem.highlight}</p>
                <p className="mt-4 text-gray-600 leading-relaxed">
                  We celebrate every milestone and foster holistic development through structured programs and
                  dedicated mentorship.
                </p>
              </div>

              {/* Right side - Achievements list */}
              <div className="space-y-4">
                {activeItem.achievements.map((achievement, idx) => (
                  <div
                    key={idx}
                    className={`group flex gap-4 rounded-2xl border ${activeItem.borderColor} ${activeItem.lightBg} p-4 transition-all duration-300 hover:shadow-lg hover:scale-105`}
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${activeItem.color} text-white font-bold`}
                    >
                      {idx + 1}
                    </div>
                    <div className="flex flex-col justify-center">
                      <p className="font-semibold text-gray-900">{achievement}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CTA Button */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/achievements"
            className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-zenith-primary to-blue-600 px-8 py-4 font-semibold text-white shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-105"
          >
            Explore All Achievements
            <svg
              className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}