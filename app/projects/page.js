"use client";

import {useState,useMemo,useEffect} from "react";
import ProjectCard from "../../components/ProjectCard";
import SectionHeading from "../../components/SectionHeading";

const projects = [
  {
    title: "Student Expense Tracker",
    description: "A Java application that helps students monitor expenses and analyze spending by category.",
    technologies: "Java, Java Swing",
    category: "Java",
  },
  {
    title: "Personal Portfolio",
    description: "A coffee-themed portfolio showcasing my background, skills, and projects.",
    technologies: "Next.js, React, Tailwind CSS",
    category: "Web Development",
  },
  {
    title: "Android Planet App",
    description: "An Android application that displays information about different planets.",
    technologies: "Android Studio, Kotlin",
    category: "Android",
  },
];


export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", "Java", "Web Development", "Android"];

  useEffect(() => {
  document.title = "My Projects | Daniel";
}, []);

  const filteredProjects = useMemo(() => {
  return selectedCategory === "All"
    ? projects
    : projects.filter(
        (project) => project.category === selectedCategory
      );
}, [selectedCategory]);


  return (
    <main className="min-h-screen bg-[#f7efe3] text-[#3b2418]">
      <section className="max-w-6xl mx-auto px-8 py-16">
        <SectionHeading
          title="My Projects"
          subtitle="Here are some of the projects I have worked on."
        />


        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-5 py-2 font-medium ${
                selectedCategory === category
                  ? "bg-[#6f4e37] text-white"
                  : "bg-[#e8d5bd] text-[#3b2418]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>


        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
            />
          ))}
        </div>
      </section>
    </main>
  );
}