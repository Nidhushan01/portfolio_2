import React, { useState, useEffect, useRef } from "react";
import { Linkedin, Github, Mail, Phone, Menu, X } from "lucide-react";

import aboutImg from "./assets/images/about/1.jpg";
import project1 from "./assets/images/projects/1.png";
import project2 from "./assets/images/projects/2.png";
import project3 from "./assets/images/projects/3.png";
import project4i from "./assets/images/projects/4i.png";
import project4 from "./assets/images/projects/4.png";
import project5 from "./assets/images/projects/5.png";
import project6 from "./assets/images/projects/6.png";
import project7 from "./assets/images/projects/7.png";
import project8 from "./assets/images/projects/8.png";
import project9 from "./assets/images/projects/9.png";
import project10 from "./assets/images/projects/10.png";
import project11 from "./assets/images/projects/11.png";
import project12 from "./assets/images/projects/12.png";

const Portfolio = () => {
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [heroText, setHeroText] = useState("");
  const [navBg, setNavBg] = useState("rgba(255, 255, 255, 0.05)");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const fullText = "Nidhushan";
  const observerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setNavBg(
        window.scrollY > 100
          ? "rgba(0, 0, 0, 0.8)"
          : "rgba(255, 255, 255, 0.05)"
      );
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    let i = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        if (i < fullText.length) {
          setHeroText(fullText.substring(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
        }
      }, 100);
      return () => clearInterval(interval);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections(
              (prev) => new Set([...prev, entry.target.dataset.id])
            );
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    document.querySelectorAll("[data-id]").forEach((el) => {
      observerRef.current.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileMenuOpen(false);
  };

  const projects = [
    {
      title: "Agentic AI Trip Navigator",
      description:
        "Agentic AI Trip Navigator is an intelligent travel planning system built using CrewAI and LangChain frameworks. Designed as an agentic AI application, it coordinates the efforts of three specialized agents — guide_expert, location_expert, and planner_expert — to collaboratively generate personalized travel itineraries.",
      github: "https://github.com/Nidhushan01/AgentiC_AI_Trip_Planner",
      image: project1,
    },
    {
      title: "Diabetic Retinopathy Diagnosis",
      description:
        "Developed deep learning models to classify the levels of diabetic retinopathy using VGG16, Inception-V3, and a custom CNN with TensorFlow. Integrated Explainable AI using LIME and Grad-CAM. Built an interactive Streamlit UI and deployed the application on Hugging Face.",
      github:
        "https://github.com/Nidhushan01/Diabetic-Retinopathy-Diagnosis-using-deeplearning",
      image: project2,
    },
    {
      title: "Xhalefit MERN Application",
      description:
        "Xhale_fit is a full-featured personalized fitness coaching web application developed using the MERN stack (MongoDB, Express.js, React, Node.js). The platform empowers users to achieve their fitness goals with custom workout plans, real-time progress tracking, and expert guidance.",
      github: "https://github.com/Nidhushan01/Xhalefit_MERN_stack",
      image: project3,
    },
    {
      title: "AI Doctor RAG System",
      description:
        "AI Doctor is an advanced medical chatbot powered by a Retrieval-Augmented Generation (RAG) system. Leveraging LangChain, OpenAI API, and embeddings, it retrieves relevant medical information and provides accurate, context-aware responses.",
      github: "https://github.com/Nidhushan01/Medical_AI_RAG_System",
      image: project4,
    },
    {
      title: "Database QA Tool",
      description:
        "AI-powered question-answering tool designed to interact with relational databases using natural language queries. Built with LangChain, the tool leverages machine learning techniques and prompt engineering to translate user questions into syntactically correct SQL queries.",
      github: "https://github.com/Nidhushan01/GEN_AI_Database_Q-A_Tool",
      image: project5,
    },
    {
      title: "BERT Twitter Sentiment Classifier",
      description:
        "Twitter (X) sentiment analysis tool using a fine-tuned BERT model. Built with Python, it leverages Hugging Face Transformers for prediction and Streamlit for an interactive UI. Users can input text to get real-time sentiment predictions.",
      github:
        "https://github.com/Nidhushan01/BERT-Driven-Twitter-Sentiment-Classifier",
      image: project6,
    },
    {
      title: "Log Classification System",
      description:
        "Hybrid Log Classification System designed to intelligently analyze and classify system logs. The system integrates LLM, Regex-based preprocessing, Sentence Transformers, DBSCAN clustering, and Logistic Regression.",
      github: "https://github.com/Nidhushan01/Log_classification_system",
      image: project7,
    },
    {
      title: "Agentic E-commerce Assistant",
      description:
        "An Agentic AI system that acts as a smart e-commerce assistant, interpreting user-defined purchase rules through natural language and autonomously evaluating conditions to simulate buying actions.",
      github: "https://github.com/Nidhushan01/Agentic_Ai_Ecommerce",
      image: project8,
    },
    {
      title: "React Movie Searcher",
      description:
        "A frontend web app built with React that lets users search for movies and save favorites. It integrates a public movie API, uses Context API for state management, and features a responsive UI.",
      github: "https://github.com/Nidhushan01/React_movie_searcher",
      image: project9,
    },
    {
      title: "News Articles QA Tool",
      description:
        "This project is a Generative AI (GenAI) tool designed for automated question answering on news articles. It uses NLP techniques with LangChain and OpenAI API to extract and generate contextually accurate answers.",
      github: "https://github.com/Nidhushan01/GEN_AI_Database_Q-A_Tool",
      image: project10,
    },
    {
      title: "House Price Prediction",
      description:
        "I developed a machine learning model to predict house prices based on various features such as location, size, and amenities. The end-to-end solution includes data preprocessing, feature engineering, model training, and evaluation.",
      github:
        "https://github.com/Nidhushan01/house_price_prediction_using_machine_learning",
      image: project11,
    },
    {
      title: "Potato Plant Health Classifier",
      description:
        "This project is a deep learning-based tool for classifying the health of potato plants. Utilizing Convolutional Neural Networks (CNNs) and built with TensorFlow, the classifier can accurately identify plant diseases.",
      github: "https://github.com/Nidhushan01/Potato-Plant-Health-Classifier",
      image: project12,
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden relative">
      {/* Custom Cursor - Removed */}

      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div
          className="absolute inset-0 bg-gradient-radial from-cyan-500/10 via-transparent to-transparent"
          style={{
            background:
              "radial-gradient(circle at 20% 80%, rgba(0, 212, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 0, 110, 0.1) 0%, transparent 50%)",
          }}
        />
      </div>

      {/* Floating Shapes */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        {[80, 120, 60, 100].map((size, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-10 animate-float"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${[10, 20, 70, 80][i]}%`,
              background: "linear-gradient(45deg, #00d4ff, #ff006e)",
              animationDelay: `${i * 2}s`,
              animationDuration: "20s",
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav
        className="fixed top-5 left-1/2 -translate-x-1/2 backdrop-blur-xl border border-white/10 rounded-full px-8 py-4 z-50 transition-all duration-300"
        style={{ background: navBg }}
      >
        <div className="hidden md:flex gap-8">
          {["Home", "About", "Projects", "Contact"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="text-white font-medium relative group"
            >
              {item}
              <span className="absolute bottom-[-5px] left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </div>
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/95 z-40 flex items-center justify-center md:hidden">
          <div className="flex flex-col gap-8 text-center">
            {["Home", "About", "Projects", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-white text-2xl font-medium"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-[60vh] flex flex-col flex items-center justify-center text-center px-4"
      >
        <div className="space-y-6">
          <h1
            className="text-5xl md:text-8xl font-black bg-gradient-to-r from-cyan-400 to-pink-600 bg-clip-text text-transparent animate-glitch"
            data-id="hero-title"
          >
            {heroText}
          </h1>
          <p
            className="text-xl md:text-2xl text-gray-400 animate-slideUp"
            style={{ animationDelay: "0.7s" }}
          >
            AI Engineer & Full Stack Developer
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 md:px-12 max-w-7xl mx-auto">
        <h2
          className="text-4xl md:text-6xl text-center mb-20 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
          data-id="about-title"
        >
          About Me
        </h2>
        <div className="grid md:grid-cols-3 gap-16 items-center">
          <div
            className="relative"
            data-id="about-image"
            style={{
              opacity: visibleSections.has("about-image") ? 1 : 0,
              transform: visibleSections.has("about-image")
                ? "translateY(0)"
                : "translateY(50px)",
              transition: "all 0.8s ease",
            }}
          >
            <div className="w-64 h-64 mx-auto rounded-3xl bg-gradient-to-br from-cyan-400 to-pink-600 p-1">
              <div className="w-full h-full rounded-3xl bg-black flex items-center justify-center text-6xl">
                <img
                  src={aboutImg}
                  alt="About"
                  className="w-full h-full object-cover rounded-3xl"
                />
              </div>
            </div>
          </div>
          <div
            className="md:col-span-2 text-gray-400 text-lg leading-relaxed space-y-4"
            data-id="about-text"
            style={{
              opacity: visibleSections.has("about-text") ? 1 : 0,
              transform: visibleSections.has("about-text")
                ? "translateY(0)"
                : "translateY(50px)",
              transition: "all 0.8s ease",
            }}
          >
            <p>
              I am a passionate Computer Engineering undergraduate with a strong
              interest in AI, Machine Learning, and Generative AI, as well as
              hands-on expertise in MERN full stack development.
            </p>
            <p>
              I thrive at the intersection of AI innovation and robust software
              engineering, where I can apply my skills to build efficient,
              scalable applications and explore cutting-edge solutions that push
              the boundaries of what's possible.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 md:px-12 max-w-7xl mx-auto">
        <h2
          className="text-4xl md:text-6xl text-center mb-20 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
          data-id="projects-title"
        >
          Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-2xl group relative overflow-hidden"
              data-id={`project-${index}`}
              style={{
                opacity: visibleSections.has(`project-${index}`) ? 1 : 0,
                transform: visibleSections.has(`project-${index}`)
                  ? "translateY(0)"
                  : "translateY(50px)",
                transition: `all 0.8s ease ${index * 0.1}s`,
              }}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
              <div className="w-full h-48 rounded-2xl overflow-hidden mb-6">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl font-bold mb-4">{project.title}</h3>
              <p className="text-gray-400 mb-6 line-clamp-4">
                {project.description}
              </p>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-white/5 border border-cyan-400 text-cyan-400 rounded-full transition-all duration-300 hover:bg-cyan-400 hover:text-black hover:-translate-y-1"
              >
                Source Code
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 md:px-12 max-w-4xl mx-auto">
        <h2
          className="text-4xl md:text-6xl text-center mb-20 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
          data-id="contact-title"
        >
          Let's Connect
        </h2>
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400"
            data-id="contact-1"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <Mail className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Email</h3>
            <p className="text-gray-400">nidhushan1313@gmail.com</p>
          </div>
          <div
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400"
            data-id="contact-2"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <Phone className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Phone</h3>
            <p className="text-gray-400">+94 76 498 7900</p>
          </div>
        </div>
        <div className="flex justify-center gap-8">
          <a
            href="https://www.linkedin.com/in/nidhushan-rajendran-a22a16244"
            target="_blank"
            rel="noopener noreferrer"
            className="w-16 h-16 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-cyan-400 hover:text-black hover:-translate-y-2 hover:rotate-360"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <Linkedin size={28} />
          </a>
          <a
            href="https://github.com/Nidhushan01"
            target="_blank"
            rel="noopener noreferrer"
            className="w-16 h-16 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-cyan-400 hover:text-black hover:-translate-y-2 hover:rotate-360"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <Github size={28} />
          </a>
        </div>
      </section>

      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(100vh) rotate(0deg);
          }
          100% {
            transform: translateY(-100px) rotate(360deg);
          }
        }
        .animate-float {
          animation: float 20s infinite linear;
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideUp {
          animation: slideUp 1s ease 0.7s both;
        }
        @keyframes glitch {
          0%,
          100% {
            transform: translate(0);
          }
          20% {
            transform: translate(-2px, 2px);
          }
          40% {
            transform: translate(-2px, -2px);
          }
          60% {
            transform: translate(2px, 2px);
          }
          80% {
            transform: translate(2px, -2px);
          }
        }
        .animate-glitch {
          animation: glitch 2s infinite;
        }
        .hover\\:rotate-360:hover {
          transform: translateY(-8px) rotate(360deg);
        }
      `}</style>
    </div>
  );
};

export default Portfolio;
