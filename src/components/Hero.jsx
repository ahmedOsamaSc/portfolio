import { Link } from "react-router";
import { motion } from "motion/react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
const Hero = () => {
  return (
    <section className="min-h-screen flex items-center py-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Content */}
          <div className="animate-fade-in-left">
            <p className="mb-4 text-lg font-medium text-primary">
              Hi, I'm Ahmed Osama 👋
            </p>

            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Ahmed Osama
              <span className="block text-primary">Front-End Developer</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              I build modern and responsive web interfaces using React,
              JavaScript, Tailwind CSS, and modern front-end tools.
            </p>

            {/* Buttons */}

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-primary/90 hover:shadow-lg"
              >
                View My Projects
              </a>

              <a
                href="#contact"
                className="inline-flex h-11 items-center justify-center rounded-md border border-input bg-background px-6 text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:text-accent-foreground hover:shadow-md"
              >
                Contact Me
              </a>
              <a
                href={`${import.meta.env.BASE_URL}Ahmed_Osama_CV.pdf`}
                download="Ahmed_Osama_CV.pdf"
                className="inline-flex h-11 items-center justify-center rounded-md border border-primary px-6 text-sm font-medium text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-primary/10 hover:shadow-md"
              >
                Download CV
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex gap-6 text-sm font-medium  animate-fade-in-up">
              <a
                href="https://github.com/ahmedOsamaSc"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center transition-all duration-300 hover:-translate-y-0.5 hover:text-primary gap-2"
              >
                <FaGithub className="h-4 w-4" />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/ahmed-osamaa-8709773a6"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center transition-all duration-300 hover:-translate-y-0.5 hover:text-primary gap-2"
              >
                <FaLinkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Image */}
          <motion.div
            className="flex justify-center md:justify-end"
            animate={{
              y: [0, -12, 0, 12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-primary/20 shadow-xl sm:h-80 sm:w-80">
              <img
                src={`${import.meta.env.BASE_URL}profile.jpg`}
                alt="Ahmed Osama"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
