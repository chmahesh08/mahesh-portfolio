"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Loader from "./components/Loader";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Code2,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa6";

const skills = {
  LANGUAGES: [
    "Python",
    "Java",
    "JavaScript",
    "SQL",
    "HTML",
    "CSS",
  ],

  "FRONTEND": [
    "React",
    "React Router",
    "Redux Toolkit",
    "HTML5",
    "CSS3",
    "Responsive Web Design",
    "MVC Architecture",
  ],

  "BACKEND": [
    "Django",
    "Flask",
    "REST APIs",
    "API Integration",
    "Backend Development",
    "Authentication",
    "CRUD Operations",
  ],

  "AI / ML": [
    "Machine Learning",
    "Deep Learning",
    "CNN",
    "RNN",
    "NLP",
    "Scikit-learn",
    "TensorFlow",
    "OpenCV",
  ],

  "Data & Analytics": [
    "NumPy",
    "Pandas",
    "Matplotlib",
    "Seaborn",
    "Data Preprocessing",
    "Data Visualization",
  ],

  "CLOUD & DEVOPS": [
    "AWS",
    "Docker",
    "Kubernetes",
    "CI/CD",
  ],

  "DATABASES": [
    "MySQL",
    "SQL",
    "Database Design",
    "Relational Databases",
  ],

  "CORE CS": [
    "DSA",
    "OOP",
    "OS",
    "Networks",
    "DBMS",
  ],

  "Development Tools": [
    "Git",
    "GitHub",
    "VS Code",
    "Jupyter Notebook",
  ],
  "[softSkills]": [
    "Adaptability",
    "Continuous Learning",
    "Analytical Thinking",
    "Problem Solving",
    "Team Collaboration",
    "Time Management",
  ],
};

const projects = [
  {
    number: "01",
    title: "Emotion-Aware Music Recommendation Platform",
    category: "AI / Full Stack",

    description:
      "A full-stack AI-powered music platform that detects user mood in real time using facial and voice-based emotion analysis and delivers personalized song recommendations.",

    highlights: [
      "CNN-based facial emotion recognition",
      "RNN-based voice emotion analysis",
      "Content-based and collaborative filtering",
      "Spotify and YouTube API integration",
      "Real-time emotion classification pipeline",
    ],

    tech: [
      "Python",
      "TensorFlow",
      "OpenCV",
      "Librosa",
      "Flask",
      "Django",
      "MySQL",
      "REST APIs",
    ],

    github: "https://github.com/chmahesh08",
  },

  {
    number: "02",
    title: "AI-Based Early Cancer Detection System",
    category: "Machine Learning",

    description:
      "An image-classification system using Convolutional Neural Networks to analyze histopathological medical images and classify cancer-related patterns.",

    highlights: [
      "CNN-based image classification",
      "Noise reduction and histogram equalization",
      "Feature extraction pipeline",
      "Mini-batch model training",
      "Hyperparameter optimization",
      "95.6% accuracy",
      "93.1% sensitivity",
      "100% specificity",
    ],

    tech: [
      "Python",
      "NumPy",
      "Pandas",
      "OpenCV",
      "Matplotlib",
      "Seaborn",
      "CNN",
      "ANN",
    ],

    github: "https://github.com/chmahesh08",
  },

  {
    number: "03",
    title: "E-Commerce Product Catalog",
    category: "Frontend / React",

    description:
      "A React-based single-page e-commerce application with product browsing, search, filtering, dynamic product pages and global shopping-cart state management.",

    highlights: [
      "React single-page application",
      "React Router multi-page navigation",
      "Product search and filtering",
      "Reusable component-based UI",
      "Dynamic product detail pages",
      "Redux Toolkit shopping cart",
    ],

    tech: [
      "React",
      "React Router",
      "Redux Toolkit",
      "JavaScript",
      "HTML",
      "CSS",
    ],

    github: "https://github.com/chmahesh08",
  },

  {
    number: "04",
    title: "Stress-Level Classification Using HRV",
    category: "AI / Data Science",

    description:
      "A machine-learning project that classifies stress levels from Heart Rate Variability data using deep learning and statistical feature selection.",

    highlights: [
      "1D CNN stress classification",
      "ANOVA-based feature selection",
      "SWELL-KW dataset",
      "Model training and validation",
      "Real-time non-invasive monitoring use case",
    ],

    tech: [
      "Python",
      "Django",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
      "1D CNN",
    ],

    github: "https://github.com/chmahesh08",
  },
];

const certifications = [
  {
    title: "Generative AI & AI Agents Workshop",
    organization: "10000Coders",
    year: "2025",
    link: "https://drive.google.com/file/d/1MzETQS2zudkQH_hFnEszSnjtjYrY5wFp/view?usp=sharing",
  },

  {
    title: "Ideathon Participation Certification",
    organization: "MRIET",
    year: "2024",
    link: "https://drive.google.com/file/d/1mO2PNtwmmLXw1oNkFxKrCulRxQw8wxJm/view?usp=sharing",
  },
];

export default function Home() {
  const [showProfile, setShowProfile] = useState(false);
  return (
    <main className="min-h-screen bg-[#050505] text-white">

      <Loader />

    {/* Profile Image Viewer */}

  {showProfile && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setShowProfile(false)}
      className="
        fixed
        inset-0
        z-[9998]
        flex
        items-center
        justify-center
        bg-black/90
        p-6
        backdrop-blur-xl
      "
    >

      {/* Close Button */}

      <button
        type="button"
        onClick={() => setShowProfile(false)}
        aria-label="Close profile picture"
        className="
          absolute
          right-6
          top-6
          z-10
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-full
          border
          border-white/10
          bg-white/[0.05]
          text-xl
          text-neutral-400
          transition
          hover:bg-white
          hover:text-black
        "
      >
        ×
      </button>


      {/* Full Image */}

      <motion.img
        initial={{
          opacity: 0,
          scale: 0.92,
          y: 20,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 0.4,
          ease: [0.22, 1, 0.36, 1],
        }}
        onClick={(event) => event.stopPropagation()}
        src="/profile.jpg"
        alt="Mahesh Cherlapelli"
        className="
          max-h-[85vh]
          max-w-[90vw]
          rounded-2xl
          object-contain
          shadow-[0_0_80px_rgba(255,255,255,0.08)]
        "
      />

    </motion.div>
  )}


      {/* =====================================================
          NAVIGATION
      ====================================================== */}

      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-xl">

        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">

          {/* Logo */}
          <a href="#" className="text-lg font-bold tracking-tight">MAHESH
            <span className="mx-[1px] inline-block text-xl font-black text-green-400 
            animate-[pulse_1.6s_ease-in-out_infinite] drop-shadow-[0_0_5px_rgba(74,222,128,0.8)]">.</span>
            <span className="text-neutral-500">DEV</span>
          </a>


          {/* Desktop navigation */}
      

    <div className="hidden items-center gap-1 md:flex">

      {[
        { label: "About", href: "#about" },
        { label: "Skills", href: "#skills" },
        { label: "Projects", href: "#projects" },
        { label: "Education", href: "#education" },
        { label: "Contact", href: "#contact" },
      ].map((item) => (

        <a
          key={item.label}
          href={item.href}
          className="
            group
            relative
            rounded-full
            px-4
            py-2
          "
        >

          {/* =========================================
              TEXT WINDOW
          ========================================== */}

          <span className="relative block h-5 overflow-hidden">

            {/* -----------------------------------------
                ORIGINAL TEXT
            ------------------------------------------ */}

            <span
              className="
                block
                whitespace-nowrap
                text-sm
                text-neutral-500
                transition-transform
                duration-500
                ease-[cubic-bezier(0.76,0,0.24,1)]
                group-hover:-translate-y-5
              "
            >
              {item.label}
            </span>


            {/* -----------------------------------------
                INCOMING TEXT
            ------------------------------------------ */}

            <span
              className="
                absolute
                left-0
                top-5
                whitespace-nowrap
                text-sm
                text-white
                transition-transform
                duration-500
                ease-[cubic-bezier(0.76,0,0.24,1)]
                group-hover:-translate-y-5
              "
            >
              {item.label}
            </span>

          </span>


          {/* =========================================
              GREEN UNDERLINE
          ========================================== */}

          <span
            className="
              absolute
              bottom-1
              left-1/2
              h-[2px]
              w-0
              -translate-x-1/2
              rounded-full
              bg-green-400
              shadow-[0_0_8px_rgba(74,222,128,0.8)]
              transition-all
              duration-500
              group-hover:w-3
            "
          />

        </a>

      ))}

    </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">

            <a
              href="https://github.com/chmahesh08"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-white/10 p-2 transition hover:bg-white hover:text-black"
            >
              <FaGithub size={17} />
            </a>

            <a
              href="https://linkedin.com/in/maheshcherlapelli"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-white/10 p-2 transition hover:bg-white hover:text-black"
            >
              <FaLinkedin size={17} />
            </a>

             {/* Profile Picture */}

              <button
                type="button"
                onClick={() => setShowProfile(true)}
                aria-label="View profile picture"
                className="
                  ml-1
                  h-9
                  w-9
                  shrink-0
                  overflow-hidden
                  rounded-full
                  border
                  border-white/20
                  bg-white/5
                  p-0
                  transition
                  duration-300
                  hover:scale-105
                  hover:border-green-400/60
                  hover:shadow-[0_0_18px_rgba(74,222,128,0.25)]
                "
              >
                <img
                  src="/profile.jpg"
                  alt="Mahesh Cherlapelli"
                  className="
                    block
                    h-full
                    w-full
                    object-cover
                    object-[50%_10%]
                  "
                />
              </button>


          </div>

        </div>

      </nav>


      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">

        {/* Background */}
        <div className="absolute inset-0 -z-10">

          {/* Glow */}
          <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.04] blur-3xl" />

          {/* Grid */}
          <div
            className="
              absolute inset-0
              bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),
              linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)]
              bg-[size:60px_60px]
            "
          />

        </div>


        <div className="mx-auto w-full max-w-5xl px-5 pt-24 text-center sm:px-6 sm:pt-20">

          {/* Name */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 text-sm font-medium uppercase tracking-[0.35em] text-neutral-500"
          >
            MAHESH CHERLAPELLI
          </motion.p>


          {/* Main title */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl"
          >
            Software Engineer
          </motion.h1>


          {/* Specialization */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 text-lg tracking-wide text-neutral-400 sm:text-xl "
          >
            Full Stack
            <span className="
                mx-2
                inline-block
                text-[15px]
                text-green-400
                drop-shadow-[0_0_7px_rgba(74,222,128,1)]
                animate-[pulse_1.6s_ease-in-out_infinite]
              ">•</span>
            AI/ML
            <span className="
                mx-2
                inline-block
                text-[15px]
                text-green-400
                drop-shadow-[0_0_7px_rgba(74,222,128,1)]
                animate-[pulse_1.6s_ease-in-out_infinite]
              ">•</span>
            Problem Solver
          </motion.p>


          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-7 text-neutral-400 sm:mt-8 sm:text-lg sm:leading-8"          >
            I build intelligent, scalable and user-focused
            software applications using Python, Java, JavaScript,
            React, Django and AI/ML technologies.
          </motion.p>


          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:items-center"          >

            <a
              href="#projects"
              className="group flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-medium text-black transition hover:bg-neutral-200"
            >
              View Projects

              <ArrowUpRight
                size={18}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>


            <a
              href="/resume.pdf"
              target="_blank"
              className="flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-neutral-200 transition hover:bg-white/10"
            >
              Download Resume
            </a>

          </motion.div>


          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-10 flex items-center justify-center gap-6 text-sm text-neutral-500"
          >

            <a
              href="https://github.com/chmahesh08"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              GitHub
            </a>

            <span className="text-neutral-800">•</span>

            <a
              href="https://linkedin.com/in/maheshcherlapelli"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              LinkedIn
            </a>

            <span className="text-neutral-800">•</span>

            <a
              href="mailto:maheshvita085@gmail.com"
              className="transition hover:text-white"
            >
              Email
            </a>

          </motion.div>


          {/* Currently Exploring */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-20"
          >

            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-neutral-600">
              Currently Exploring
            </p>

            <div className="flex flex-wrap justify-center gap-3">

              {[
                "AI/ML",
                "LLMs",
                "RAG",
                "Vector DBs",
                "LangChain",
                "language models",
              ].map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-neutral-400 transition hover:border-white/20 hover:text-white"
                >
                  {technology}
                </span>
              ))}

            </div>

          </motion.div>


          {/* Scroll */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-16 flex justify-center"
          >
            <a
              href="#about"
              className="text-neutral-600 transition hover:text-white"
            >
              <ArrowDown size={18} />
            </a>
          </motion.div>

        </div>

      </section>

      {/* =====================================================
          ABOUT
      ====================================================== */}

      <section
        id="about"
         className="border-t border-white/10 py-20 sm:py-28 lg:py-32"
      >

        <div className="mx-auto max-w-6xl px-5 sm:px-6">

          <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
            About Me
          </p>


          <div className="mt-8 grid gap-8 sm:gap-10 md:grid-cols-2 md:gap-12">

            <div>

              <h2 className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl md:text-5xl">
                Building software
                <span className="text-neutral-500">
                  {" "}from idea to prototype.
                </span>
              </h2>

            </div>


            <div className="space-y-6 text-lg leading-8 text-neutral-400">

              <p>
                I'm Mahesh Cherlapelli, an Information Technology
                graduate with hands-on experience building full-stack
                and AI-driven applications.
              </p>

              <p>
                I enjoy working across the stack — from building
                React interfaces and managing application state to
                developing backend logic, REST APIs and external
                service integrations.
              </p>

              <p>
                My technical interests include software engineering,
                artificial intelligence, machine learning and
                modern application development.
              </p>

            </div>

          </div>


          {/* Quick facts */}
          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">

            <div className="bg-[#080808] p-7">

              <MapPin
                size={20}
                className="mb-5 text-neutral-500"
              />

              <p className="text-sm text-neutral-500">
                Location
              </p>

              <p className="mt-2 text-lg">
                Hyderabad, India
              </p>

            </div>


            <div className="bg-[#080808] p-7">

              <GraduationCap
                size={20}
                className="mb-5 text-neutral-500"
              />

              <p className="text-sm text-neutral-500">
                Education
              </p>

              <p className="mt-2 text-lg">
                B.Tech — Information Technology
              </p>

            </div>


            <div className="bg-[#080808] p-7">

              <Code2
                size={20}
                className="mb-5 text-neutral-500"
              />

              <p className="text-sm text-neutral-500">
                Focus
              </p>

              <p className="mt-2 text-lg">
                Full Stack & AI/ML
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          SKILLS
      ====================================================== */}

      <section
        id="skills"
 className="border-t border-white/10 py-20 sm:py-28 lg:py-32"      >

        <div className="mx-auto max-w-6xl px-5 sm:px-6">

          <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
            Technical Skills
          </p>

          <h2 className="mt-5 text-3xl font-medium leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Technologies I work with.
          </h2>


          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2">

            {Object.entries(skills).map(([category, items]) => (

              <div
                key={category}
                className="bg-[#080808] p-8"
              >

                <h3 className="mb-6 text-sm uppercase tracking-widest text-neutral-500">
                  {category}
                </h3>


                <div className="flex flex-wrap gap-2">

                  {items.map((skill) => (

                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-neutral-300 transition hover:border-white/20 hover:bg-white/[0.06]"
                    >
                      {skill}
                    </span>

                  ))}

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          PROJECTS
      ====================================================== */}

      <section
        id="projects"
        className="border-t border-white/10 py-20 sm:py-28 lg:py-32"
      >

        <div className="mx-auto max-w-6xl px-5 sm:px-6">

          <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
            Selected Work
          </p>

          <h2 className="mt-5 text-3xl font-medium leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Projects I'm proud of.
          </h2>


          <div className="mt-16 space-y-5">

            {projects.map((project) => (

              <motion.article
                key={project.number}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition duration-300 hover:bg-white/[0.05] sm:p-7 md:p-10"              >

                <div className="grid gap-5 sm:gap-7 md:grid-cols-[70px_1fr_auto] md:gap-8">

                  {/* Number */}
                  <div>

                    <span className="text-sm text-neutral-600">
                      {project.number}
                    </span>

                  </div>


                  {/* Content */}
                  <div>

                    <div className="mb-3 flex flex-wrap items-center gap-3">

                      <h3 className="text-2xl font-medium">
                        {project.title}
                      </h3>

                      <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-neutral-500">
                        {project.category}
                      </span>

                    </div>


                    <p className="max-w-3xl leading-7 text-neutral-400">
                      {project.description}
                    </p>


                    {/* Highlights */}
                    <div className="mt-6 grid gap-2 md:grid-cols-2">

                      {project.highlights.map((highlight) => (

                        <div
                          key={highlight}
                          className="flex items-start gap-2 text-sm text-neutral-500"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-600" />

                          {highlight}
                        </div>

                      ))}

                    </div>


                    {/* Tech */}
                    <div className="mt-7 flex flex-wrap gap-2">

                      {project.tech.map((tech) => (

                        <span
                          key={tech}
                          className="rounded-full bg-white/5 px-3 py-1 text-xs text-neutral-400"
                        >
                          {tech}
                        </span>

                      ))}

                    </div>

                  </div>


                  {/* GitHub */}
                  <div className="md:text-right">

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-white"
                    >
                      View GitHub

                      <ExternalLink size={15} />
                    </a>

                  </div>

                </div>

              </motion.article>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          EDUCATION
      ====================================================== */}

      <section
        id="education"
        className="border-t border-white/10 py-20 sm:py-28 lg:py-32"
      >

        <div className="mx-auto max-w-6xl px-5 sm:px-6">

          <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
            Education
          </p>

          <h2 className="mt-5 text-3xl font-medium leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Academic background.
          </h2>


          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:mt-16 sm:p-8 md:p-10">

            <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">

              <div className="flex gap-5">

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <GraduationCap
                    size={24}
                    className="text-neutral-400"
                  />
                </div>


                <div>

                  <h3 className="text-2xl font-medium">
                    Bachelor of Technology
                  </h3>

                  <p className="mt-2 text-neutral-400">
                    Information Technology
                  </p>

                  <p className="mt-4 text-neutral-500">
                    Malla Reddy Institute of Engineering and Technology
                  </p>

                </div>

              </div>


              <div className="md:text-right">

                <p className="text-sm text-neutral-500">
                  Nov 2022 — May 2026
                </p>

                <p className="mt-3 text-lg">
                  CGPA: <span className="font-medium">8.79</span>
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CERTIFICATIONS
      ====================================================== */}

      <section className="border-t border-white/10 py-20 sm:py-28 lg:py-32">

        <div className="mx-auto max-w-6xl px-5 sm:px-6">

          <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
            Certifications
          </p>

          <h2 className="mt-5 text-3xl font-medium leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Continuous learning.
          </h2>


          <div className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-2">

            {certifications.map((certification) => (

              <div
                key={certification.title}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition hover:bg-white/[0.05] sm:p-8"              >

                <Award
                  size={24}
                  className="mb-6 text-neutral-500"
                />

                <h3 className="text-xl font-medium">
                  {certification.title}
                </h3>

                <div className="mt-4 flex flex-col gap-4 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between">

                  <span>
                    {certification.organization}
                  </span>

                  <span>
                    {certification.year}
                  </span>

                  <a
                    href={certification.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-neutral-300 transition hover:bg-white hover:text-black"                  >
                    View Certificate
                    <ExternalLink size={15} />
                  </a>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          CONTACT
      ====================================================== */}

      <section
        id="contact"
        className="border-t border-white/10 py-20 sm:py-28 lg:py-32"
      >

        <div className="mx-auto max-w-6xl px-5 sm:px-6">

          <div className="max-w-3xl">

            <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
              Contact
            </p>

            <h2 className="mt-5 text-4xl font-medium leading-tight tracking-tight sm:text-5xl md:text-7xl">
              Let's build something
              <span className="text-neutral-500">
                {" "}useful.
              </span>
            </h2>

            <p className="mt-8 text-lg leading-8 text-neutral-400">
              I'm open to software engineering, full-stack,
              AI/ML and related opportunities.
            </p>


            {/* Email */}
            <a
              href="mailto:maheshvita085@gmail.com"
              className="mt-8 inline-flex max-w-full items-center gap-3 overflow-hidden rounded-full bg-white px-5 py-3.5 text-sm font-medium text-black transition hover:bg-neutral-200 sm:mt-10 sm:px-7 sm:text-base"            >
              <Mail size={18} />

              maheshvita085@gmail.com

              <ArrowUpRight size={18} />

            </a>


            {/* Social */}
            <div className="mt-10 flex flex-wrap gap-6">

              <a
                href="https://github.com/chmahesh08"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-neutral-500 transition hover:text-white"
              >
                <FaGithub size={18} />

                GitHub
              </a>


              <a
                href="https://linkedin.com/in/maheshcherlapelli"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-neutral-500 transition hover:text-white"
              >
                <FaLinkedin size={18} />

                LinkedIn
              </a>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ====================================================== */}

      <footer className="border-t border-white/10 py-8">

        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <p className="text-sm text-neutral-500">
              © 2026 Mahesh Cherlapelli
            </p>

            <p className="mt-1 text-xs text-neutral-700">
              Software Engineer • AI/ML • Full Stack
            </p>

          </div>


          <a
            href="#"
            className="text-sm text-neutral-500 transition hover:text-white"
          >
            Back to top ↑
          </a>

        </div>

      </footer>

    </main>
  );
}