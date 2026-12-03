"use client";
import type {Project} from "@/content/projects";
import {localizeProject} from "@/content/project-translations";
import {useLanguage} from "./useLanguage";
import {Subnav} from "./Subnav";
import {ProjectGrid} from "./ProjectGrid";
export function ProjectsIndex({projects}:{projects:Project[]}){const {lang,t}=useLanguage();return <main id="main-content" className="subpage"><div className="wrap"><Subnav/><h1>{t("Projects","Проекты","Жобалар")}</h1><ProjectGrid lang={lang} projects={projects.map(p=>localizeProject(p,lang))}/></div></main>}
