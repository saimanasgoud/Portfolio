import React, { useState, useEffect } from "react";

export default function Footer() {
  const [bookPage, setBookPage] = useState(0);
  const [activeCard, setActiveCard] = useState(0);

  // const techData = [
  //   {
  //     name: "Vite + React",
  //     points: [
  //       "Fast and efficient build tool",
  //       "Component-based UI development",
  //       "Excellent developer experience",
  //       "Highly scalable and maintainable",
  //     ],
  //     tags: ["Fast", "Scalable", "Maintainable", "Developer-friendly"],
  //   },
  //   {
  //     name: "Tailwind CSS",
  //     points: [
  //       "Utility-first styling for rapid design",
  //       "Consistent and responsive layouts",
  //       "Minimal custom CSS required",
  //       "Easy to customize and extend",
  //     ],
  //     tags: ["Utility-first", "Responsive", "Customizable", "Efficient"],
  //   },
  //   {
  //     name: "CSS",
  //     points: [
  //       "Custom styles for unique design touches",
  //       "Fine control over layout and visuals",
  //       "Complements Tailwind for special cases",
  //     ],
  //     tags: ["Flexible", "Precise", "Complementary"],
  //   },
  //   {
  //     name: "Firebase",
  //     points: [
  //       "Secure user authentication out of the box",
  //       "Real-time cloud database for live updates",
  //       "Scalable backend without server management",
  //       "Simplifies full-stack development",
  //     ],
  //     tags: ["Secure", "Real-time", "Scalable", "Serverless"],
  //   },
  // ];

  const techData = [
    {
      front: {
        name: "☕ Java",
        points: [
          "Object Oriented Programming",
          "Collections Framework",
          "Exception Handling",
          "Multithreading",
          "Java Streams",
        ],
        tag: "Backend Language",
        color: "from-orange-500 to-red-600",
      },
      back: {
        name: "🍃 Spring Boot",
        points: [
          "Build REST APIs",
          "Spring MVC Architecture",
          "Spring Data JPA",
          "Spring Security",
          "Dependency Injection",
        ],
        tag: "Java Framework",
        color: "from-green-500 to-emerald-600",
      },
    },

    {
      front: {
        name: "⚛️ React",
        points: [
          "Component Based UI",
          "React Hooks",
          "State Management",
          "Virtual DOM",
          "React Router",
        ],
        tag: "Frontend Library",
        color: "from-cyan-500 to-blue-600",
      },
      back: {
        name: "🎨 Tailwind CSS",
        points: [
          "Utility First CSS",
          "Responsive Design",
          "Dark Mode Support",
          "Reusable Styling",
          "Fast UI Development",
        ],
        tag: "CSS Framework",
        color: "from-sky-500 to-indigo-600",
      },
    },

    {
      front: {
        name: "⚡ JavaScript",
        points: [
          "ES6 Features",
          "DOM Manipulation",
          "Promises",
          "Async Await",
          "API Integration",
        ],
        tag: "Programming Language",
        color: "from-yellow-500 to-orange-500",
      },
      back: {
        name: "⚡ Vite",
        points: [
          "Fast Development Server",
          "Hot Module Replacement",
          "Optimized Builds",
          "Modern Plugins",
          "Frontend Tooling",
        ],
        tag: "Build Tool",
        color: "from-purple-500 to-violet-600",
      },
    },

    {
      front: {
        name: "🗄️ MySQL",
        points: [
          "SQL Queries",
          "Database Design",
          "Joins",
          "Indexes",
          "Normalization",
        ],
        tag: "Database",
        color: "from-blue-600 to-cyan-600",
      },
      back: {
        name: "🐬 MySQL Workbench",
        points: [
          "ER Diagrams",
          "SQL Editor",
          "Database Modeling",
          "Schema Management",
          "Backup Tools",
        ],
        tag: "Database Tool",
        color: "from-indigo-500 to-blue-700",
      },
    },

    {
      front: {
        name: "🔥 Firebase",
        points: [
          "Authentication",
          "Firestore Database",
          "Cloud Storage",
          "Hosting",
          "Realtime Updates",
        ],
        tag: "Cloud Platform",
        color: "from-orange-400 to-red-500",
      },
      back: {
        name: "📮 Postman",
        points: [
          "API Testing",
          "Request Collections",
          "API Documentation",
          "Mock Servers",
          "Automation Testing",
        ],
        tag: "API Tool",
        color: "from-red-500 to-pink-600",
      },
    },

    {
      front: {
        name: "🐙 Git",
        points: [
          "Version Control",
          "Branch Management",
          "Merge Operations",
          "Code History",
          "Collaboration",
        ],
        tag: "VCS",
        color: "from-orange-600 to-red-700",
      },
      back: {
        name: "🐱 GitHub",
        points: [
          "Repositories",
          "Pull Requests",
          "GitHub Actions",
          "Project Hosting",
          "Team Collaboration",
        ],
        tag: "Code Platform",
        color: "from-gray-600 to-gray-900",
      },
    },

    {
      front: {
        name: "🐳 Docker",
        points: [
          "Containers",
          "Images",
          "Docker Compose",
          "Application Deployment",
          "DevOps Workflow",
        ],
        tag: "Container Tool",
        color: "from-blue-500 to-sky-600",
      },
      back: {
        name: "🐧 Linux",
        points: [
          "Command Line",
          "Shell Scripting",
          "File Management",
          "Permissions",
          "Server Management",
        ],
        tag: "Operating System",
        color: "from-purple-600 to-indigo-700",
      },
    },

    {
      front: {
        name: "🌐 REST API",
        points: [
          "HTTP Methods",
          "JSON Data",
          "CRUD Operations",
          "JWT Authentication",
          "Client Server Model",
        ],
        tag: "API Architecture",
        color: "from-green-500 to-teal-600",
      },
      back: {
        name: "🏛 MVC",
        points: [
          "Model Layer",
          "View Layer",
          "Controller Layer",
          "Clean Architecture",
          "Code Separation",
        ],
        tag: "Design Pattern",
        color: "from-purple-500 to-pink-600",
      },
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard((prev) =>
        prev === techData.length - 1 ? 0 : prev + 1
      );
    }, 5000); // 5 seconds

    return () => clearInterval(interval);
  }, []);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState("");

  // Content for each link
  const legalMessages = {
    privacy:
      "Your details are fully encrypted in my database. There is no chance anyone else can access your data. Privacy is my top priority.",
    legal:
      "All legal information ensures your rights and mine are fully respected. Your data remains safe and secure.",
    copyrights:
      "Copyrights are protected. All creative works are respected and your content is safe.",
    terms:
      "Terms of Service promote a trustworthy environment. Your experience is secure and positive.",
  };

  // Handle link click to open modal with message
  function openModal(type) {
    setModalContent(legalMessages[type]);
    setModalOpen(true);
  }

  // Close modal handler
  function closeModal() {
    setModalOpen(false);
    setModalContent("");
  }

  return (
    <footer className="p-2  mt-1 border-t bg-gradient-to-r from-gray-50 via-gray-100 to-gray-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 rounded-t-[20px] shadow-inner">
      <div className="flex flex-col mt-8 md:flex-row justify-between items-center gap-8 max-w-6xl mx-auto">
        {/* 🌐 Social Links */}
        <div className="flex flex-wrap justify-center gap-8">
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/saimanas/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 font-medium hover:text-blue-600 transform hover:scale-110 transition duration-300"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
              alt="LinkedIn Logo"
              className="w-8 h-8"
            />
            <span>LinkedIn</span>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/saimanasgoud/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 font-medium hover:text-gray-900 dark:hover:text-white transform hover:scale-105 transition duration-300"
          >
            <img
              src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
              alt="GitHub Logo"
              className="w-8 h-8"
            />
            <span>GitHub</span>
          </a>

          {/* HackerRank */}
          <a
            href="https://www.hackerrank.com/profile/saimanas"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 font-medium hover:text-green-600 transform hover:scale-105 transition duration-300"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/6/65/HackerRank_logo.png"
              alt="HackerRank Logo"
              className="w-8 h-8"
            />
            <span>HackerRank</span>
          </a>
        </div>

        {/* ⚙️ Contact & Built With */}
        <div className="text-center md:text-right space-y-2 max-w-md">
          <p className="text-gray-700 dark:text-gray-300">
            🚀 Built with:{" "}
            <span className="font-semibold text-blue-600">Vite + React,</span>{" "}
            <span className="font-semibold text-cyan-500">Tailwind CSS,</span>{" "}
            <span className="font-semibold text-yellow-500">Firebase,</span>{" "}
            <span className="font-semibold text-pink-500">CSS</span>
          </p>

          <p className="text-gray-700 dark:text-gray-300">
            📧 Reach me at:{" "}
            <a
              href="mailto:saimanas670@gmail.com"
              className="underline hover:text-blue-500 transition"
            >
              saimanas670@gmail.com
            </a>
          </p>
        </div>
      </div>


      <p className="text-gray-700 pl-10 dark:text-gray-300 flex justify-center md:justify-end mt-2 gap-2">
        <img
          src="https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg"
          alt="India Flag"
          className="w-8 h-5 rounded-sm object-cover "
        />
        India, Telangana, Hyderabad
      </p>
      {/* Technologies & Why I Chose Them */}
      {/* <h2 className="text-2xl font-bold mb-5 text-center text-gray-100 pt-10">
        Core Tools & Their Benefits      </h2> */}
      {/* <section className="mt-12 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-5 px-1">
        {techData.map(({ name, points, tags }) => (
          <div
            key={name}
            className="bg-white dark:bg-gray-800 p-2 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-3">
              {name}
            </h3>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 text-left space-y-1 mb-3">
              {points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              {(tags || []).map((tag, i) => (
                <span
                  key={i}
                  className="bg-blue-100 dark:bg-blue-700 text-blue-800 dark:text-blue-200 text-xs font-semibold px-3 py-1 rounded-full select-none"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section> */}


    
{/* Technologies & Why I Chose Them */}
{/* <h2 className="text-2xl font-bold mb-6 text-center text-gray-100 pt-10">
  Technologies I Work With
</h2> */}


<h2
  className="
    pt-10
    mb-8
    text-center
    text-4xl
    sm:text-5xl
    md:text-6xl
    font-extrabold
    tracking-tight
    text-transparent
    bg-clip-text
    bg-gradient-to-r
    from-cyan-400
    via-blue-500
    to-purple-500
    animate-titleFloat
  "
>
  Technologies I Work With
</h2>
<section className="mt-8 max-w-6xl mx-auto px-4">
  <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">

    {techData.flatMap((skill) => [skill.front, skill.back]).map((tech, index) => (
      <div
        key={index}
        className="
          group
          relative
          rounded-xl
          border border-gray-700/60
          bg-gray-900/70
          backdrop-blur-sm
          p-4
          text-center
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-blue-500/70
          hover:bg-gray-800
          hover:shadow-lg
          hover:shadow-blue-500/10
        "
      >

        {/* Technology Icon */}
        <div
          className="
            mx-auto
            mb-3
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-xl
            bg-gray-800
            text-2xl
            shadow-inner
            transition-transform
            duration-300
            group-hover:scale-110
          "
        >
          {tech.name.split(" ")[0]}
        </div>

        {/* Technology Name */}
        <h3 className="text-sm font-bold text-white truncate">
          {tech.name.substring(2)}
        </h3>

        {/* Category */}
        <p className="mt-1 text-xs text-gray-400">
          {tech.tag}
        </p>

        {/* Bottom Accent */}
        <div
          className="
            mx-auto
            mt-3
            h-1
            w-8
            rounded-full
            bg-gradient-to-r
            from-blue-500
            to-cyan-400
            transition-all
            duration-300
            group-hover:w-14
          "
        />

      </div>
    ))}

  </div>
</section>

{/* Professional Footer Navigation */}
<section className="mt-12 max-w-6xl mx-auto px-6">

  <div className="
    border-t border-gray-700/50
    border-b border-gray-700/50
    py-10
  ">

    <div className="
      grid
      grid-cols-2
      md:grid-cols-4
      gap-10
    ">

      {/* Navigation */}
      <div>
        <h3 className="
          text-sm
          font-semibold
          uppercase
          tracking-wider
          text-white
          mb-5
        ">
          Navigation
        </h3>

        <ul className="space-y-3 text-sm">

          <li>
            <a
              href="#home"
              className="
                text-gray-400
                hover:text-blue-400
                transition
              "
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#about"
              className="
                text-gray-400
                hover:text-blue-400
                transition
              "
            >
              About Me
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="
                text-gray-400
                hover:text-blue-400
                transition
              "
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="
                text-gray-400
                hover:text-blue-400
                transition
              "
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="
                text-gray-400
                hover:text-blue-400
                transition
              "
            >
              Contact
            </a>
          </li>

        </ul>
      </div>


      {/* Explore */}
      <div>
        <h3 className="
          text-sm
          font-semibold
          uppercase
          tracking-wider
          text-white
          mb-5
        ">
          Explore
        </h3>

        <ul className="space-y-3 text-sm">

          <li>
            <a
              href="#projects"
              className="
                text-gray-400
                hover:text-blue-400
                transition
              "
            >
              Featured Projects
            </a>
          </li>

          <li>
            <a
              href="#experience"
              className="
                text-gray-400
                hover:text-blue-400
                transition
              "
            >
              Experience
            </a>
          </li>

          <li>
            <a
              href="#education"
              className="
                text-gray-400
                hover:text-blue-400
                transition
              "
            >
              Education
            </a>
          </li>

          <li>
            <a
              href="#certifications"
              className="
                text-gray-400
                hover:text-blue-400
                transition
              "
            >
              Certifications
            </a>
          </li>

          <li>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="
                text-gray-400
                hover:text-blue-400
                transition
              "
            >
              Resume
            </a>
          </li>

        </ul>
      </div>


      {/* Connect */}
      <div>
        <h3 className="
          text-sm
          font-semibold
          uppercase
          tracking-wider
          text-white
          mb-5
        ">
          Connect
        </h3>

        <ul className="space-y-3 text-sm">

          <li>
            <a
              href="https://github.com/saimanasgoud/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                text-gray-400
                hover:text-white
                transition
              "
            >
              GitHub
            </a>
          </li>

          <li>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                text-gray-400
                hover:text-blue-400
                transition
              "
            >
              LinkedIn
            </a>
          </li>

          <li>
            <a
              href="https://www.hackerrank.com/profile/saimanas"
              target="_blank"
              rel="noopener noreferrer"
              className="
                text-gray-400
                hover:text-green-400
                transition
              "
            >
              HackerRank
            </a>
          </li>

          <li>
            <a
              href="mailto:saimanas670@gmail.com"
              className="
                text-gray-400
                hover:text-blue-400
                transition
              "
            >
              Email Me
            </a>
          </li>

        </ul>
      </div>


      {/* Contact */}
      <div>
        <h3 className="
          text-sm
          font-semibold
          uppercase
          tracking-wider
          text-white
          mb-5
        ">
          Contact
        </h3>

        <ul className="space-y-4 text-sm">

          <li>
            <span className="block text-xs text-gray-500 mb-1">
              Email
            </span>

            <a
              href="mailto:saimanas670@gmail.com"
              className="
                text-gray-400
                hover:text-blue-400
                transition
                break-all
              "
            >
              saimanas670@gmail.com
            </a>
          </li>

          <li>
            <span className="block text-xs text-gray-500 mb-1">
              Location
            </span>

            <span className="text-gray-400">
              Hyderabad, Telangana
            </span>
          </li>

          <li>
            <span className="block text-xs text-gray-500 mb-1">
              Country
            </span>

            <span className="text-gray-400">
              🇮🇳 India
            </span>
          </li>

        </ul>
      </div>

    </div>


    {/* Footer CTA */}
    <div className="
      mt-10
      pt-8
      border-t border-gray-700/40
      flex
      flex-col
      md:flex-row
      md:items-center
      md:justify-between
      gap-5
    ">

      <div>
        <h3 className="text-lg font-semibold text-white">
          Have a project in mind?
        </h3>

        <p className="text-sm text-gray-400 mt-1">
          Let's connect and turn your idea into something meaningful.
        </p>
      </div>

      <a
        href="mailto:saimanas670@gmail.com"
        className="
          inline-flex
          items-center
          justify-center
          px-5
          py-2.5
          rounded-lg
          bg-blue-600
          hover:bg-blue-700
          text-white
          text-sm
          font-medium
          transition
          duration-300
          whitespace-nowrap
        "
      >
        Get In Touch →
      </a>

    </div>

  </div>

</section>

{/* Legal Section */}
      <div className="mt-10 max-w-6xl mx-auto flex flex-wrap justify-center gap-6 text-gray-600 dark:text-gray-400 text-sm">
        <button
          onClick={() => openModal("privacy")}
          className="hover:underline hover:text-blue-600 transition"
        >
          Privacy Policy
        </button>
        <button
          onClick={() => openModal("legal")}
          className="hover:underline hover:text-blue-600 transition"
        >
          Legal
        </button>
        <button
          onClick={() => openModal("copyrights")}
          className="hover:underline hover:text-blue-600 transition"
        >
          Copyrights
        </button>
        <button
          onClick={() => openModal("terms")}
          className="hover:underline hover:text-blue-600 transition"
        >
          Terms of Service
        </button>
      </div>

      <p className="text-sm mt-6 text-gray-500 dark:text-gray-400 text-center">
        © {new Date().getFullYear()} <span className="font-medium">Sai Manas Goud</span>. All
        rights reserved.
      </p>

      {/* 💬 Bottom Message */}
      <div className="mt-5 text-center max-w-6xl mx-auto">
        <p className="text-green-600 dark:text-green-400 p-3 font-medium tracking-wide">
          Thanks for visiting! Let's build something amazing together 🚀
        </p>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <div
            className="bg-white dark:bg-gray-900 p-6 rounded-lg max-w-md mx-4 text-gray-900 dark:text-gray-100 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl bg-transprant font-semibold mb-4">INFO</h3>
            <p>{modalContent}</p>
            <button
              onClick={closeModal}
              className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
