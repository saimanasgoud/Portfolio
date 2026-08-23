import React, { useState } from "react";
import "./Services.css";

import {
  ChevronDown,
  ChevronUp,
  Code2,
  Globe,
  Server,
  Database,
  Wrench,
  Smartphone,
  CheckCircle2,
} from "lucide-react";

export default function Services() {
  const [openCard, setOpenCard] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  const services = [
    {
      id: 1,
      icon: <Globe size={45} className="text-blue-600" />,
      title: "Full Stack Web Development",
      short:
        "Complete web applications from frontend to backend using modern technologies.",
      details: [
        "Modern React Frontend",
        "Spring Boot Backend",
        "REST API Development",
        "Database Design",
        "Authentication & Authorization",
        "Deployment Ready",
      ],
      tech: ["React", "Spring Boot", "Java", "MySQL", "JWT", "Git"],
    },

    {
      id: 2,
      icon: <Code2 size={45} className="text-green-600" />,
      title: "Custom Website Development",
      short:
        "Professional websites designed according to your business requirements.",
      details: [
        "Portfolio Websites",
        "Business Websites",
        "Landing Pages",
        "Modern UI Design",
        "SEO Friendly Structure",
        "Fast Performance",
      ],
      tech: ["React", "Tailwind", "JavaScript", "HTML", "CSS"],
    },

    {
      id: 3,
      icon: <Server size={45} className="text-purple-600" />,
      title: "Backend API Development",
      short:
        "Secure and scalable backend services with Spring Boot and Java.",
      details: [
        "REST APIs",
        "Spring Security",
        "JWT Authentication",
        "CRUD Operations",
        "Exception Handling",
        "Validation",
      ],
      tech: ["Java", "Spring Boot", "Hibernate", "JPA", "Postman"],
    },

    {
      id: 4,
      icon: <Database size={45} className="text-orange-600" />,
      title: "Database Design",
      short:
        "Optimized relational database architecture for scalable applications.",
      details: [
        "MySQL Database",
        "Table Design",
        "Relationships",
        "Query Optimization",
        "Backup Strategy",
        "Data Security",
      ],
      tech: ["MySQL", "SQL", "Workbench"],
    },

    {
      id: 5,
      icon: <Smartphone size={45} className="text-pink-600" />,
      title: "Responsive UI Development",
      short:
        "Responsive interfaces that work perfectly across all screen sizes.",
      details: [
        "Mobile First Design",
        "Tablet Optimization",
        "Desktop UI",
        "Dark Mode",
        "Smooth Animations",
        "Accessibility",
      ],
      tech: ["React", "Tailwind", "CSS", "Responsive"],
    },

    {
      id: 6,
      icon: <Wrench size={45} className="text-red-600" />,
      title: "Website Maintenance",
      short:
        "Keep your application secure, updated and running efficiently.",
      details: [
        "Bug Fixes",
        "Performance Optimization",
        "Feature Updates",
        "Security Improvements",
        "Code Refactoring",
        "Continuous Support",
      ],
      tech: ["Git", "Debugging", "Optimization"],
    },
  ];

  return (
    <section className="bg-gradient-to-b from-slate-50 via-white to-blue-50 min-h-screen py-20 mt-10 px-5">

      <div className="max-w-7xl mx-auto">

        {/* Hero */}

        <div className="text-center mb-16">

          <span className="px-4 py-2 blink rounded-full bg-blue-100 text-blue-700 font-semibold">
            Professional Software Development Services
          </span>

          <h1 className="text-4xl font-bold mt-6 text-gray-800 service-card">
            What I Can Build For You <br></br> <hr className="my-4 border-orange-500" />
            <span className="text-xl font-semibold slide text-gray-600 block mt-4">
              Transforming Ideas into Powerful Applications<hr className="my-4 border-orange-500" /></span>
          </h1>

          <p className="text-gray-600 mt-6 fade-in max-w-3xl mx-auto text-lg leading-8">
            I develop modern, scalable and responsive web applications
            with clean architecture, secure backend systems,
            optimized databases and beautiful user experiences.
          </p>

        </div>

        {/* Statistics */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:scale-105 transition">

            <h2 className="text-4xl font-bold text-blue-600">
              99%
            </h2>

            <p className="text-gray-600 mt-2">
              Client Satisfaction
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:scale-105 transition">

            <h2 className="text-4xl font-bold text-green-600">
              15+
            </h2>

            <p className="text-gray-600 mt-2">
              Technologies
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:scale-105 transition">

            <h2 className="text-4xl font-bold text-purple-600">
              100%
            </h2>

            <p className="text-gray-600 mt-2">
              Responsive
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:scale-105 transition">

            <h2 className="text-4xl font-bold text-red-600">
              24/7
            </h2>

            <p className="text-gray-600 mt-2">
              Support
            </p>

          </div>

        </div>

        {/* Services */}

        <div className="grid lg:grid-cols-2 gap-8">

          {services.map((service) => (

            <div
              key={service.id}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition duration-500 overflow-hidden border"
            >

              <div
                onClick={() =>
                  setOpenCard(openCard === service.id ? null : service.id)
                }
                className="cursor-pointer p-8 flex justify-between items-center"
              >

                <div className="flex gap-5 items-center">

                  {service.icon}

                  <div>

                    <h2 className="text-2xl font-bold text-gray-800">
                      {service.title}
                    </h2>

                    <p className="text-gray-500 mt-2">
                      {service.short}
                    </p>

                  </div>

                </div>

                {openCard === service.id ? (
                  <ChevronUp />
                ) : (
                  <ChevronDown />
                )}

              </div>

              {openCard === service.id && (

                <div className="px-8 pb-8 border-t">

                  <h3 className="font-bold text-blue-700 mt-6 mb-4">
                    What You'll Get
                  </h3>

                  <div className="space-y-3">

                    {service.details.map((item, index) => (

                      <div
                        key={index}
                        className="flex items-center gap-3"
                      >

                        <CheckCircle2
                          size={18}
                          className="text-green-600"
                        />

                        <span className="text-gray-700">
                          {item}
                        </span>

                      </div>

                    ))}

                  </div>

                  <h3 className="font-bold text-blue-700 mt-8 mb-4">
                    Technologies
                  </h3>

                  <div className="flex flex-wrap gap-3">

                    {service.tech.map((tech) => (

                      <span
                        key={tech}
                        className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-600 hover:text-white transition"
                      >
                        {tech}
                      </span>

                    ))}

                  </div>

                  <button
                    className="mt-8 bg-blue-600 hover:bg-blue-700 transition text-white px-7 py-3 rounded-xl font-semibold"
                  >
                    Discuss Project
                  </button>

                </div>

              )}

            </div>

          ))}

        </div>

      </div>

      {/* Development Process */}

      <div className="mt-22">

        <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
          The Journey From Concept to Launch<br></br><hr className="my-4 border-orange-500" />
          <span className="text-xl font-semibold text-gray-600 block mt-4">
            How I Deliver & My Approach to Software Development<br></br>
          </span><hr className="my-4 border-orange-500" />
        </h2>

        <p className="text-center text-gray-600 mb-16 max-w-3xl mx-auto">
          Every project follows a structured workflow to ensure quality,
          performance and timely delivery.
        </p>

        <div className="grid md:grid-cols-5 gap-8">

          {[
            {
              number: "01",
              title: "Discussion",
              desc: "Understanding project goals, requirements and expectations."
            },
            {
              number: "02",
              title: "Planning",
              desc: "Designing architecture, selecting technologies and preparing workflow."
            },
            {
              number: "03",
              title: "Development",
              desc: "Building responsive frontend and scalable backend systems."
            },
            {
              number: "04",
              title: "Testing",
              desc: "Testing functionality, fixing bugs and improving performance."
            },
            {
              number: "05",
              title: "Deployment",
              desc: "Deploying the application with future scalability in mind."
            }
          ]
            .map((step) => (

              <div
                key={step.number}
                className="relative bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition"
              >

                <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold mb-6">
                  {step.number}
                </div>

                <h3 className="text-xl font-bold mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-600 leading-7">
                  {step.desc}
                </p>

              </div>

            ))}

        </div>

      </div>

      {/* Why Choose Me */}

      <div className="mt-22">

        <h2 className="text-4xl font-bold text-center text-gray-800">
          Why Should You Choose <span className="text-green-500">My Services</span><br></br>
          <hr className="my-4 border-orange-500" />
          <span className="text-xl font-semibold text-gray-600 block mt-4">
            Building Trust Through Quality Development</span>
          <hr className="my-4 border-orange-500" />
        </h2>

        <p className="text-center text-gray-600 mt-4 mb-14">
          More than writing code, I focus on delivering reliable solutions,
          creating secure, scalable, and user-friendly applications that
          solve real-world challenges and deliver lasting value..
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition">

            <div className="text-5xl mb-5">⚡</div>

            <h3 className="font-bold text-xl mb-3">
              Fast Performance
            </h3>

            <p className="text-gray-600">
              Applications optimized for speed and smooth user experience.
            </p>

          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition">

            <div className="text-5xl mb-5">🔒</div>

            <h3 className="font-bold text-xl mb-3">
              Secure Code
            </h3>

            <p className="text-gray-600">
              Authentication, authorization and secure backend architecture.
            </p>

          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition">

            <div className="text-5xl mb-5">📱</div>

            <h3 className="font-bold text-xl mb-3">
              Responsive Design
            </h3>

            <p className="text-gray-600">
              Looks beautiful across desktop, tablet and mobile devices.
            </p>

          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition">

            <div className="text-5xl mb-5">🚀</div>

            <h3 className="font-bold text-xl mb-3">
              Scalable Solutions
            </h3>

            <p className="text-gray-600">
              Built using clean architecture that grows with your business.
            </p>

          </div>

        </div>

      </div>

      {/* FAQ */}

      <div className="mt-22">

        <h2 className="text-4xl font-bold text-center mb-14">
          Before We Get Started
          <hr className="my-4 border-orange-500" />
          <span className="text-xl font-semibold text-gray-600 block mt-4">
            Let's Answer Your Questions
          </span>
          <hr className="my-4 border-orange-500" />
        </h2>

        {
          [
            {
              q: "What types of web applications can you develop?",
              a: "I specialize in developing modern, scalable, and responsive web applications tailored to different business needs. This includes portfolio websites, business websites, admin dashboards, full-stack web applications, REST API-based systems, authentication modules, and database-driven applications. I primarily use Java, Spring Boot, React.js, Tailwind CSS, MySQL, and Git to build applications that are secure, maintainable, and optimized for performance. Every project is designed with clean architecture, responsive layouts, and future scalability in mind."
            },
            {
              q: "How do you ensure the quality and reliability of your projects?",
              a: "Quality is a key part of my development process. Before delivering any application, I thoroughly test every feature to ensure it functions as expected across different browsers and screen sizes. I follow clean coding practices, organize the project with a maintainable architecture, optimize database queries, and implement proper exception handling and validation. Version control with Git allows me to track changes efficiently, while code reviews and testing help minimize bugs and improve long-term maintainability."
            },
            {
              q: "Can you customize or improve an existing website or application?",
              a: "Yes. I can enhance existing applications by adding new features, redesigning user interfaces, improving responsiveness, optimizing performance, fixing bugs, and integrating new APIs or database functionality. Whether the project requires frontend improvements, backend enhancements, or full-stack modifications, I focus on delivering solutions that integrate smoothly with the existing system while maintaining code quality and stability."
            },
            {
              q: "What technologies and development tools do you work with?",
              a: "My primary technology stack includes Java, Spring Boot, React.js, JavaScript, HTML5, CSS3, Tailwind CSS, MySQL, Hibernate, JPA, REST APIs, Git, GitHub, Maven, and Postman. I also have experience implementing authentication systems, responsive user interfaces, API integration, and database management. I continuously learn modern development practices to ensure the applications I build follow current industry standards."
            },
            {
              q: "What can clients or recruiters expect when working with you?",
              a: "When working with me, you can expect clear communication, a structured development process, and a strong focus on delivering high-quality software. I begin by understanding project requirements, then plan the architecture, develop clean and efficient code, thoroughly test every feature, and provide support during deployment if required. My goal is not just to complete a project but to create reliable, scalable, and user-friendly applications that provide long-term value while meeting business objectives."
            }
          ]

            .map((faq, index) => (

              <div
                key={index}
                className="bg-white rounded-2xl shadow-md mb-5 overflow-hidden"
              >

                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex justify-between items-center px-8 py-6 font-semibold text-left"
                >

                  {faq.q}

                  {openFaq === index ? <ChevronUp /> : <ChevronDown />}

                </button>

                {openFaq === index && (

                  <div className="px-8 pb-6 text-gray-600">

                    {faq.a}

                  </div>

                )}

              </div>

            ))}

      </div>
      
    </section>
  );
}