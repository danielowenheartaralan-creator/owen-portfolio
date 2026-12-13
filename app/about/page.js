import SkillBadge from "../../components/SkillBadge";
import InfoCard from "../../components/InfoCard";
import HighlightCard from "../../components/HighlightCard";


export default function About() {
  const skills = [
    "Java",
    "JavaScript",
    "HTML",
    "CSS",
    "React",
    "Next.js",
    "Kotlin",
    "MySQL",
  ];


  const interests = [
    "Coffee",
    "Technology",
    "Programming",
    "Gaming",
    "Music",
    "Learning New Things",
  ];


  return (
    <main className="min-h-screen bg-[#f7efe3] text-[#3b2418]">
      <section className="mx-auto max-w-5xl px-8 py-20">
        <p className="mb-3 text-sm tracking-[4px] text-[#6f4e37]">
          GET TO KNOW ME
        </p>


        <h1 className="mb-8 text-4xl font-bold md:text-6xl">
          A Little About Me.
        </h1>


        <div className="rounded-2xl bg-[#e8d5bd] p-8 md:p-12">
          <h2 className="mb-4 text-2xl font-bold">
            Hello, I'm Daniel! ☕
          </h2>


          <p className="text-lg leading-8">
            I'm an Information Technology student at Holy Cross of
            Davao College. I enjoy learning about technology,
            programming, and creating digital experiences.
            I'm continuously improving my skills and exploring
            new ideas as I work toward becoming a software developer.
          </p>
        </div>


        <div className="mt-10 rounded-2xl border border-[#e8d5bd] bg-white p-8 shadow-md">
          <h2 className="mb-4 text-2xl font-bold">
            My Professional Interests
          </h2>


          <p className="leading-8 text-[#6f4e37]">
            I'm interested in software development, web development,
            and cybersecurity. I enjoy exploring how technology
            works, solving programming problems, and creating
            useful digital solutions. My goal is to continue
            developing my technical knowledge and gain experience
            through future projects.
          </p>
        </div>


        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <InfoCard
            title="Education"
            description="Bachelor of Science in Information Technology at Holy Cross of Davao College."
          />


          <HighlightCard
            title="Career Goals"
            value="Aspiring Software Developer | Exploring Cybersecurity and Web Development"
          />
        </div>


        <div className="mt-12">
          <h2 className="mb-5 text-2xl font-bold">
            My Technical Skills
          </h2>


          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <SkillBadge key={skill} skill={skill} />
            ))}
          </div>
        </div>


        <div className="mt-12">
          <h2 className="mb-5 text-2xl font-bold">
            Things I Enjoy
          </h2>


          <div className="flex flex-wrap gap-3">
            {interests.map((interest) => (
              <span
                key={interest}
                className="rounded-full bg-[#6f4e37] px-5 py-3 text-sm text-white"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}