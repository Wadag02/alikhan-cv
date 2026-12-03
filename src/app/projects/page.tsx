import {getProjects} from "@/content/projects";
import {ProjectsIndex} from "@/components/ProjectsIndex";
export const metadata={title:"Projects",alternates:{canonical:"/projects"}};
export default function Projects(){return <ProjectsIndex projects={getProjects()}/>;}
