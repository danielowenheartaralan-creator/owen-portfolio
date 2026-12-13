"use client";


import { useState, useMemo, useEffect } from "react";
import ProjectCard from "../../components/ProjectCard";
import SectionHeading from "../../components/SectionHeading";


const projects = [
  {
    id: "student-expense-tracker",
    title: "Student Expense Tracker",
    description:
      "A Java application that helps students monitor expenses and analyze spending by category.",
    technologies: "Java, Java Swing",
    category: "Java",
  },
  {
    id: "personal-portfolio",
    title: "Personal Portfolio",
    description:
      "A coffee-themed portfolio showcasing my background, skills, and projects.",
    technologies: "Next.js, React, Tailwind CSS",
    category: "Web Development",
  },
  {
    id: "android-planet-app",
    title: "Android Planet App",
    description:
      "An Android application that displays information about different planets.",
    technologies: "Android Studio, Kotlin",
    category: "Android",
  },
];


export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");


  const categories = ["All", "Java", "Web Development", "Android"];


  useEffect(() => {
    document.title = "My Projects | Daniel";
  }, []);


  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" ||
        project.category === selectedCategory;


      const searchText = searchTerm.toLowerCase();


      const matchesSearch =
        project.title.toLowerCase().includes(searchText) ||
        project.description.toLowerCase().includes(searchText) ||
        project.technologies.toLowerCase().includes(searchText);


      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);


  return (
    <main className="min-h-screen bg-[#f7efe3] text-[#3b2418]">
      <section className="mx-auto max-w-6xl px-8 py-16">
        <SectionHeading
          title="My Projects"
          subtitle="Here are some of the projects I have worked on."
        />


        {/* SEARCH BAR */}
        <div className="mb-6">
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search projects or technologies..."
            aria-label="Search projects"
            className="w-full rounded-xl border border-[#c69c6d] bg-white p-4 outline-none transition focus:border-[#6f4e37] focus:ring-2 focus:ring-[#e8d5bd]"
          />
        </div>


        {/* CATEGORY FILTER */}
        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
              className={`rounded-full px-5 py-2 font-medium transition ${
                selectedCategory === category
                  ? "bg-[#6f4e37] text-white"
                  : "bg-[#e8d5bd] text-[#3b2418] hover:bg-[#c69c6d]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>


        {/* PROJECT RESULTS */}
        <p className="mb-5 text-sm text-[#6f4e37]">
          Showing {filteredProjects.length} of {projects.length} projects
        </p>


        {filteredProjects.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                technologies={project.technologies}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#e8d5bd] bg-white p-10 text-center">
            <h2 className="mb-2 text-xl font-bold">
              No Projects Found
            </h2>
            <p className="text-[#6f4e37]">
              Try another search term or category.
            </p>


            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}
              className="mt-5 rounded-full bg-[#6f4e37] px-6 py-3 text-white transition hover:bg-[#3b2418]"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}