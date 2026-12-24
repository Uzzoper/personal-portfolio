"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { ProjectCard } from "@/components/ui/project-card";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/data";
import { useLanguage } from "@/components/language-context";
import { ProjectTranslation } from "@/lib/dictionaries";
import { Reveal } from "@/components/ui/reveal";

const INITIAL_VISIBLE_COUNT = 6;

export function Projects() {
  const { dictionary } = useLanguage();
  const [showAll, setShowAll] = useState(false);

  const translatedProjects = projects.map((project) => {
    const key = project.id as keyof typeof dictionary.projects.items;
    const dictProject = dictionary.projects.items[key] as
      | ProjectTranslation
      | undefined;

    return {
      ...project,
      title: dictProject?.title || project.title,
      description: dictProject?.description || project.description,
    };
  });

  const visibleProjects = showAll
    ? translatedProjects
    : translatedProjects.slice(0, INITIAL_VISIBLE_COUNT);
  const hasMore =
    translatedProjects.length > INITIAL_VISIBLE_COUNT && !showAll;

  return (
    <section id="projects" className="py-20 md:py-32">
      <div className="container max-w-screen-xl mx-auto px-4">
        <Reveal>
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {dictionary.projects.title}
            </h2>
            <p className="text-xl text-muted-foreground mt-2">
              {dictionary.projects.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProjects.map((project, index) => {
            const isRevealed = index >= INITIAL_VISIBLE_COUNT;
            const staggerIndex = isRevealed
              ? index - INITIAL_VISIBLE_COUNT
              : index;

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                {...(isRevealed
                  ? { animate: { opacity: 1, y: 0 } }
                  : {
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true, margin: "-50px" } as const,
                    })}
                transition={{
                  duration: 0.5,
                  delay: staggerIndex * 0.08,
                  ease: "easeOut",
                }}
              >
                <ProjectCard {...project} />
              </motion.div>
            );
          })}
        </div>

        <AnimatePresence>
          {hasMore && (
            <motion.div
              key="show-more-projects"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="mt-12 flex justify-center"
            >
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="group"
                onClick={() => setShowAll(true)}
                aria-expanded={showAll}
              >
                {dictionary.projects.showMore}
                <ChevronDown
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
