"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useRef, useEffect, useState, useMemo } from "react"; // Tambahkan import React

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTv,
  faUserGear,
  faGlobe,
  faWandMagicSparkles,
  faDatabase,
} from "@fortawesome/free-solid-svg-icons";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { projects, getRandomProjects } from "@/data/project_data";
import type { Project } from "@/types/project";
import ProjectCard from "@/components/ProjectCard";
import Jumbotron from "@/components/Jumbotron";

// Opsional: Buat interface untuk Tech Stack agar lebih rapi (TypeScript Practice)
interface TechStack {
  name: string;
  src: string;
  rounded: boolean;
}

export default function Home() {
  // CAROUSEL INFINITY
  const scrollRef = useRef<HTMLDivElement>(null); // Tambahkan type HTMLDivElement
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [startX, setStartX] = useState<number>(0);
  const [scrollLeft, setScrollLeft] = useState<number>(0);

  // Data array
  const techStacks: TechStack[] = [
    { name: "HTML", src: "/images/socmed/html.png", rounded: false },
    { name: "CSS", src: "/images/socmed/css.png", rounded: false },
    { name: "Bootstrap", src: "/images/socmed/bootstrap.png", rounded: true },
    {
      name: "Tailwind CSS",
      src: "/images/socmed/tailwind-css.png",
      rounded: true,
    },
    { name: "JavaScript", src: "/images/socmed/javascript.png", rounded: true },
    { name: "React.js", src: "/images/socmed/react.png", rounded: true },
    { name: "Next.js", src: "/images/socmed/next-js.png", rounded: true },
    { name: "Express.js", src: "/images/socmed/express-js.png", rounded: true },
    { name: "Node.js", src: "/images/socmed/node-js.png", rounded: true },
    { name: "PHP", src: "/images/socmed/php.png", rounded: true },
    { name: "Python", src: "/images/socmed/python.png", rounded: true },
    { name: "Django", src: "/images/socmed/django.png", rounded: true },
  ];

  // Efek auto-scroll tanpa henti
  useEffect(() => {
    const el = scrollRef.current;
    let animationId: number; // Tambahkan type number

    const scroll = () => {
      // Hanya berjalan jika mouse TIDAK sedang ditekan (isDragging = false)
      if (el && !isDragging) {
        el.scrollLeft += 1;
        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, [isDragging]); // Hapus isPaused dari dependency array

  // Handler untuk Mouse/Pointer Dragging dengan Type Support
  const handleDragStart = (
    e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>,
  ) => {
    if (!scrollRef.current) return;

    setIsDragging(true);

    // Pengecekan aman untuk MouseEvent vs TouchEvent
    const pageX = "touches" in e ? e.touches[0].pageX : e.pageX;
    setStartX(pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleDragMove = (
    e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>,
  ) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();

    const pageX = "touches" in e ? e.touches[0].pageX : e.pageX;
    const x = pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  // RANDOM PROJECTS
  const [randomProjects, setRandomProjects] = useState<Project[]>([]);
  const [projectLoading, setProjectLoading] = useState<boolean>(true);

  useEffect(() => {
    const initializeRandomProjects = () => {
      const selected = getRandomProjects(3, projects);
      setRandomProjects(selected);
      setProjectLoading(false);
    };

    initializeRandomProjects();
  }, []);

  const gridClassName = useMemo(
    () =>
      `grid md:grid-cols-3 grid-cols-2 items-start md:gap-x-4 md:gap-y-6 sm:gap-x-2 sm:gap-y-4 gap-x-1 gap-y-2 mt-6 mb-8 ${
        projectLoading ? "opacity-50" : "opacity-100"
      }`,
    [projectLoading],
  );

  return (
    <>
      <Jumbotron />

      <main>
        {/* ABOUT ME */}
        <section>
          <article>
            <span className="text-5xl text-justify">
              Hi! I&apos;m Naufal, a <b>full-stack web developer</b> passionate
              about coding. I specialize in <b>creating minimalist designs</b>{" "}
              using
              <i> frameworks</i> and <i>libraries</i>. I love crafting{" "}
              <b>user-friendly websites</b> that showcase my work and connect
              with others. Thank you for visiting my portfolio!
            </span>
            <div className="w-full overflow-hidden mt-8">
              <div
                ref={scrollRef}
                className="flex gap-4 overflow-x-hidden cursor-grab active:cursor-grabbing no-scrollbar w-full select-none py-4"
                onMouseDown={handleDragStart}
                onMouseMove={handleDragMove}
                onMouseUp={handleDragEnd}
                onMouseLeave={handleDragEnd}
                onTouchStart={handleDragStart}
                onTouchMove={handleDragMove}
                onTouchEnd={handleDragEnd}
                // Hapus onClick={handleClick} karena logika pause sekarang ikut Drag (tekan tahan)
              >
                {[...techStacks, ...techStacks].map((tech, index) => (
                  <div
                    key={index}
                    className="flex shrink-0 flex-col justify-center items-center h-[141.66px] w-[141.66px] shadow-sm rounded-[10px] bg-white border border-gray-100"
                  >
                    <Image
                      src={tech.src}
                      alt={tech.name}
                      width={100}
                      height={100}
                      draggable={false}
                      className={`pointer-events-none ${
                        tech.rounded ? "rounded-full" : ""
                      }`}
                    />
                    <span className="font-medium mt-2 pointer-events-none">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </section>

        {/* MY WORKS */}
        <section>
          <article>
            <h1>My Projects</h1>

            {/* PROJECTS */}
            {projectLoading ? (
              <div className="flex justify-center items-center min-h-[400px]">
                <div className="animate-pulse text-gray-500">
                  Loading projects...
                </div>
              </div>
            ) : (
              <div className={gridClassName}>
                {randomProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    projectImg={project.img}
                    projectName={project.title}
                    projectTools={project.tool}
                    projectDesc={project.desc}
                    projectGithub={project.github}
                    projectLink={project.link}
                  />
                ))}
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={() =>
                  setRandomProjects(getRandomProjects(3, projects))
                }
                className="px-6 py-2 bg-main text-white rounded-lg"
                aria-label="Show different random projects"
              >
                Show Different Projects
              </button>
              <Link
                href="/work"
                className="px-6 py-2 bg-transparent text-main border-2 border-main rounded-lg"
                aria-label="See all projects"
              >
                See All Projects<i className="fa-solid fa-angle-right"></i>
              </Link>
            </div>
          </article>
        </section>

        {/* MY SERVICES */}
        <section>
          <article>
            <h1>My Services</h1>

            <div className="grid md:grid-cols-3 grid-cols-2 gap-x-4 gap-y-8 mt-6">
              <div className="flex flex-col">
                <FontAwesomeIcon
                  className="md:text-2xl sm:text-xl text-lg text-secondary"
                  icon={faTv}
                />
                <span className="font-semibold text-main md:text-2xl sm:text-xl text-lg mt-2 mb-2 pb-2 mx-auto border-b-2 border-accent">
                  Front-end Development
                </span>
                <p className="text-secondary md:text-base sm:text-sm text-xs text-justify">
                  I turn Figma dreams into real, clickable, fast-as-hell
                  websites. Using React, Tailwind, and all the cool front-end
                  magic, I craft sleek, responsive UIs that don’t just look good
                  — they feel good. Your users deserve smooth vibes, and I
                  deliver.
                </p>
              </div>
              <div className="flex flex-col">
                <FontAwesomeIcon
                  className="md:text-2xl sm:text-xl text-lg text-secondary"
                  icon={faUserGear}
                />
                <span className="font-semibold text-main md:text-2xl sm:text-xl text-lg mt-2 mb-2 pb-2 mx-auto border-b-2 border-accent">
                  Back-end Development
                </span>
                <p className="text-secondary md:text-base sm:text-sm text-xs text-justify">
                  I handle the behind-the-scenes chaos so your app runs smooth.
                  From APIs that actually make sense to databases that don’t
                  randomly crash, I build back-ends that are clean, scalable,
                  and ready for anything — with Node, Express, and database
                  wizardry in my toolkit.
                </p>
              </div>
              <div className="flex flex-col">
                <FontAwesomeIcon
                  className="md:text-2xl sm:text-xl text-lg text-secondary"
                  icon={faGlobe}
                />
                <span className="font-semibold text-main md:text-2xl sm:text-xl text-lg mt-2 mb-2 pb-2 mx-auto border-b-2 border-accent">
                  Web Development
                </span>
                <p className="text-secondary md:text-base sm:text-sm text-xs text-justify">
                  I build websites that don’t just exist — they slap. Front-end?
                  Clean, fast, responsive. Back-end? Solid, secure, scalable.
                  Full-stack web dev with modern tools like React, Tailwind, and
                  Node. I turn ideas into dope, working products.
                </p>
              </div>
              <div className="flex flex-col">
                <FontAwesomeIcon
                  className="md:text-2xl sm:text-xl text-lg text-secondary"
                  icon={faWandMagicSparkles}
                />
                <span className="font-semibold text-main md:text-2xl sm:text-xl text-lg mt-2 mb-2 pb-2 mx-auto border-b-2 border-accent">
                  UI/UX Development
                </span>
                <p className="text-secondary md:text-base sm:text-sm text-xs text-justify">
                  I don’t just design pretty pixels — I create experiences that
                  hit. Smooth UI, intuitive UX, no fluff. I go from mockups to
                  live code using Figma + React + Tailwind like it’s second
                  nature. If users vibe with it, I’ve done my job.
                </p>
              </div>
              <div className="flex flex-col">
                <FontAwesomeIcon
                  className="md:text-2xl sm:text-xl text-lg text-secondary"
                  icon={faDatabase}
                />
                <span className="font-semibold text-main md:text-2xl sm:text-xl text-lg mt-2 mb-2 pb-2 mx-auto border-b-2 border-accent">
                  Database Development
                </span>
                <p className="text-secondary md:text-base sm:text-sm text-xs text-justify">
                  I make sure your app’s brain doesn’t fry. With solid schema
                  design, clean queries, and smooth API integration, I keep your
                  data flowing — fast, reliable, and ready to scale. Mongo? SQL?
                  Got it covered.
                </p>
              </div>
            </div>
          </article>
        </section>
      </main>
    </>
  );
}
