"use client";

import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCaretDown,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";
import type { Project } from "@/types/project";
import ProjectCard from "@/components/ProjectCard";

export default function WorkPage() {
  /* DROPDOWNS */
  const [toolsDrop, setToolsDrop] = useState(false);
  const [typesDrop, setTypesDrop] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null); // Used to detect outside clicks

  const toggleToolsDrop = useCallback(() => setToolsDrop((p) => !p), []);
  const toggleTypesDrop = useCallback(() => setTypesDrop((p) => !p), []);

  const tools = ["All", "HTML", "CSS", "JavaScript"];
  const types = ["All", "landing page", "web app", "web game"];

  /* PROJECTS */
  const [isLoading, setIsLoading] = useState(true);
  const [toolsValue, setToolsValue] = useState("Tools");
  const [searchValue, setSearchValue] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [allProjects, setAllProjects] = useState<Project[]>([]);

  // CLOSE DROPDOWNS ON OUTSIDE CLICK
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        filterRef.current &&
        !filterRef.current.contains(event.target as Node)
      ) {
        setToolsDrop(false);
        setTypesDrop(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // FETCH ALL PROJECTS
  useEffect(() => {
    const fetchAllProjects = async () => {
      try {
        setIsLoading(true); // Start loading
        const res = await fetch("/api/projects");
        if (!res.ok) throw new Error("Failed to fetch projects");

        const data: Project[] = await res.json();
        setAllProjects(data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false); // Stop loading regardless of success/error
      }
    };
    fetchAllProjects();
  }, []);

  // FILTERED PROJECTS
  const filteredProjects = useMemo(() => {
    return allProjects.filter((p) => {
      const matchesSearch = p.title
        .toLowerCase()
        .includes(searchValue.toLowerCase());

      const matchesTool =
        toolsValue === "Tools" || toolsValue === "All"
          ? true
          : p.tool.some(
              (tool) => tool.toLowerCase() === toolsValue.toLowerCase(),
            );

      // Treat 'All' in types as a wildcard
      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.includes("All") ||
        selectedTags.includes(p.type.toLowerCase());

      return matchesSearch && matchesTool && matchesTags;
    });
  }, [searchValue, toolsValue, selectedTags, allProjects]);

  // RESET FILTERS
  const resetFilters = () => {
    setSearchValue("");
    setToolsValue("Tools");
    setSelectedTags([]);
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setSelectedTags((prev) =>
      checked ? [...prev, value] : prev.filter((tag) => tag !== value),
    );
  };

  return (
    <div className="wrapper">
      <div className="content">
        {/* TITLE */}
        <h1 className="text-3xl font-bold text-center mb-8">My Projects</h1>

        <div className="flex" ref={filterRef}>
          {/* SEARCH BAR */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="relative w-full h-fit md:mr-4 sm:mr-3 mr-2"
          >
            <input
              type="text"
              placeholder="Search projects..."
              className="w-full md:py-3 py-2 md:px-5 px-4 border-b-2 md:text-base sm:text-sm text-xs border-secondary focus:outline-none focus:border-main transition-colors"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              className="absolute top-1/2 right-0 bg-[#fff] md:px-5 px-3 text-secondary -translate-y-1/2"
            />
          </form>

          {/* TOOLS FILTER */}
          <div className="relative flex flex-col w-[200px] border-r-2 border-white">
            <button
              type="button"
              className="flex! justify-between items-center h-full w-full bg-main text-white font-medium md:text-lg sm:text-base text-sm sm:px-4 px-3 rounded-l-[10px]"
              onClick={toggleToolsDrop}
            >
              <span>{toolsValue}</span>
              <FontAwesomeIcon
                icon={faCaretDown}
                className={`transition-transform duration-200 ${
                  toolsDrop ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`absolute top-full left-0 w-full z-10 transition-all duration-200 shadow-lg ${
                toolsDrop
                  ? "opacity-100 visible translate-y-2"
                  : "opacity-0 invisible pointer-events-none translate-y-0"
              }`}
            >
              {tools.map((tool, index) => (
                <button
                  key={tool}
                  type="button"
                  onClick={() => {
                    setToolsValue(tool);
                    setToolsDrop(false);
                  }}
                  className={`w-full block bg-white hover:bg-gray-50 text-secondary md:text-base sm:text-sm text-xs text-center py-3 cursor-pointer ${
                    index % 2 === 1 ? "border-y border-gray-200" : ""
                  } ${index === tools.length - 1 ? "rounded-b-[10px]" : ""}`}
                >
                  {tool}
                </button>
              ))}
            </div>
          </div>

          {/* TYPES FILTER */}
          <div className="relative flex flex-col w-[215px]">
            <button
              type="button"
              className="flex! justify-between items-center h-full w-full bg-main text-white font-medium md:text-lg sm:text-base text-sm sm:px-4 px-3 rounded-r-[10px]"
              onClick={toggleTypesDrop}
            >
              <span>Types</span>
              <FontAwesomeIcon
                icon={faCaretDown}
                className={`transition-transform duration-200 ${
                  typesDrop ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`absolute top-full left-0 w-full z-10 transition-all duration-200 shadow-lg ${
                typesDrop
                  ? "opacity-100 visible translate-y-2"
                  : "opacity-0 invisible pointer-events-none translate-y-0"
              }`}
            >
              {types.map((tag, index) => (
                <label
                  key={tag}
                  className={`flex align-center sm:gap-2 gap-1 w-full bg-white hover:bg-gray-50 text-secondary md:text-base sm:text-sm text-xs py-3 md:px-3 sm:px-2 px-1 cursor-pointer ${
                    index % 2 === 1 ? "border-y border-gray-200" : ""
                  } ${index === types.length - 1 ? "rounded-b-[10px]" : ""}`}
                >
                  <input
                    className="w-4 h-4 accent-main cursor-pointer"
                    type="checkbox"
                    value={tag}
                    name="types"
                    onChange={handleCheckboxChange}
                    checked={selectedTags.includes(tag)}
                  />
                  <span>{tag.charAt(0).toUpperCase() + tag.slice(1)}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* PROJECTS GRID / STATES */}
        <div className="mt-10">
          {isLoading ? (
            /* LOADING STATE */
            <div className="flex justify-center items-center min-h-[40vh]">
              <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 border-4 border-gray-200 border-t-main rounded-full animate-spin"></div>
                <span className="text-secondary font-medium animate-pulse">
                  Loading projects...
                </span>
              </div>
            </div>
          ) : filteredProjects.length === 0 ? (
            /* NO PROJECTS FOUND STATE */
            <div className="flex flex-col justify-center items-center min-h-[40vh] text-center px-4">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <FontAwesomeIcon
                  icon={faMagnifyingGlass}
                  className="text-3xl text-gray-400"
                />
              </div>
              <h3 className="text-xl font-semibold text-main mb-2">
                No projects found
              </h3>
              <p className="text-secondary mb-6 max-w-md">
                We couldn&apos;t find any projects matching your current
                filters. Try adjusting your search or clearing the selected
                tools and types.
              </p>
              <button
                onClick={resetFilters}
                className="px-6 py-2 bg-main text-white rounded-lg hover:bg-main/90 transition-colors"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            /* PROJECTS RENDER */
            <div className="grid md:grid-cols-3 grid-cols-2 items-start md:gap-x-6 md:gap-y-8 sm:gap-x-4 sm:gap-y-6 gap-x-2 gap-y-4 md:mt-10 sm:mt-8 mt-6">
              {filteredProjects.map((project) => (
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
        </div>
      </div>
    </div>
  );
}
