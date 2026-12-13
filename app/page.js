import ProjectCard from "../components/ProjectCard";
import Image from "next/image";


export default function Home() {
  const projects = [
    {
      title: "Student Expense Tracker",
      description:
        "A Java application that tracks student expenses and organizes spending by category.",
      technologies: "Java • Java Swing",
    },
    {
      title: "Personal Portfolio",
      description:
        "A personal website showcasing my background, skills, and projects.",
      technologies: "Next.js • JavaScript • Tailwind CSS",
    },
    {
      title: "Android Planet App",
      description:
        "An Android learning project featuring information about different planets.",
      technologies: "Android Studio • Kotlin",
    },
  ];


  const skills = [
    {
      title: "Programming",
      description: "Java, JavaScript, and basic programming concepts.",
    },
    {
      title: "Web Development",
      description: "HTML, CSS, React, and Next.js.",
    },
    {
      title: "Database",
      description: "MySQL and database fundamentals.",
    },
    {
      title: "Tools",
      description: "VS Code, Android Studio, and Git.",
    },
  ];


  const interests = [
    "Web Development",
    "Programming",
    "Cybersecurity",
    "Technology",
    "Problem Solving",
  ];


  return (
    <main className="min-h-screen bg-[#f7efe3] text-[#3b2418]">
      {/* HERO SECTION */}
      <section
        id="home"
        className="mx-auto flex max-w-6xl flex-col items-start gap-10 px-8 py-24 md:flex-row md:items-center md:py-32"
      >
        <div className="flex-1">
          <p className="mb-5 text-sm tracking-[3px] text-[#6f4e37]">
            BREWING IDEAS, BUILDING DREAMS ☕
          </p>


          <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
            Coffee Lover.
            <br />
            Aspiring Developer.
          </h1>


          <p className="max-w-xl text-lg leading-8 text-[#6f4e37]">
            I'm Daniel, an IT student who loves coffee,
            technology, and creating digital experiences.
            Fueled by curiosity, creativity, and a good cup
            of coffee, I'm always learning something new.
          </p>


          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-[#3b2418] px-7 py-4 font-semibold text-white transition hover:bg-[#6f4e37]"
            >
              View My Work
            </a>


            <a
              href="#contact"
              className="rounded-lg border border-[#6f4e37] px-7 py-4 font-semibold text-[#3b2418] transition hover:bg-[#e8d5bd]"
            >
              Contact Me
            </a>


            <a
              href="/daniel-resume.pdf"
              download="Daniel_Aralan_Resume.pdf"
              className="rounded-lg bg-[#6f4e37] px-7 py-4 font-semibold text-white transition hover:bg-[#3b2418]"
            >
              Download My Resume ↓
            </a>
          </div>
        </div>


        <div className="flex w-full justify-center md:w-1/3">
          <Image
            src="/daniel.png"
            alt="Daniel's profile photo"
            width={300}
            height={300}
            className="h-56 w-56 rounded-full border-8 border-[#e8d5bd] object-cover object-[68%_25%] shadow-xl md:h-64 md:w-64"
          />
        </div>
      </section>


      {/* ABOUT SECTION */}
      <section id="about" className="bg-[#e8d5bd] px-8 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm tracking-[3px] text-[#6f4e37]">
            GET TO KNOW ME
          </p>


          <h2 className="mb-6 text-4xl font-bold md:text-5xl">
            About Me.
          </h2>


          <p className="max-w-3xl text-lg leading-8 text-[#6f4e37]">
            I'm Daniel, an Information Technology student at
            Holy Cross of Davao College. I enjoy learning
            programming, exploring new technologies, and
            developing applications that solve real-world
            problems.


            My goal is to become a skilled software developer
            and continuously improve my technical abilities.
          </p>


          <h3 className="mb-5 mt-10 text-2xl font-bold">
            My Interests
          </h3>


          <div className="flex flex-wrap gap-3">
            {interests.map((interest) => (
              <span
                key={interest}
                className="rounded-full border border-[#6f4e37] px-5 py-3 text-sm text-[#3b2418] transition hover:bg-[#6f4e37] hover:text-white"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </section>


      {/* SKILLS SECTION */}
      <section id="skills" className="px-8 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm tracking-[3px] text-[#6f4e37]">
            WHAT I WORK WITH
          </p>


          <h2 className="mb-10 text-4xl font-bold md:text-5xl">
            My Skills.
          </h2>


          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill) => (
              <div
                key={skill.title}
                className="rounded-2xl border border-[#e8d5bd] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <h3 className="mb-3 text-xl font-bold">
                  {skill.title}
                </h3>


                <p className="leading-7 text-[#6f4e37]">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* PROJECTS SECTION */}
      <section id="projects" className="bg-[#e8d5bd] px-8 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm tracking-[3px] text-[#6f4e37]">
            MY RECENT WORK
          </p>


          <h2 className="mb-10 text-4xl font-bold md:text-5xl">
            Featured Projects.
          </h2>


          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                description={project.description}
                technologies={project.technologies}
              />
            ))}
          </div>


          <a
            href="/projects"
            className="mt-8 inline-block rounded-lg bg-[#3b2418] px-7 py-4 font-semibold text-white transition hover:bg-[#6f4e37]"
          >
            See All Projects →
          </a>
        </div>
      </section>


      {/* CONTACT SECTION */}
      <section id="contact" className="px-8 py-24 text-center">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-sm tracking-[3px] text-[#6f4e37]">
            GET IN TOUCH
          </p>


          <h2 className="mb-6 text-4xl font-bold md:text-5xl">
            Let's Connect.
          </h2>


          <p className="text-lg leading-8 text-[#6f4e37]">
            I'm always interested in learning, collaborating,
            and exploring new opportunities in technology.
            Feel free to reach out!
          </p>


          <a
            href="mailto:danielowenheart.aralan@hcdc.edu.ph"
            className="mt-8 inline-block rounded-lg bg-[#3b2418] px-8 py-4 font-semibold text-white transition hover:bg-[#6f4e37]"
          >
            Email Me
          </a>
        </div>
      </section>
    </main>
  );
}