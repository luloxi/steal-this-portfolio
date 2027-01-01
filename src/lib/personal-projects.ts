import { PROJECT_MEDIA } from "@/content/project-media";
import type { HomeProject } from "@/components/personal-projects";
import { getProjects } from "@/lib/projects-db";
import { projectBody, projectTitle } from "@/lib/projects";

const LANDING_PROJECT_IDS = ["cename", "garpen", "malito"] as const;

export async function getPersonalProjects(): Promise<HomeProject[]> {
  const all = await getProjects();
  const projects: HomeProject[] = LANDING_PROJECT_IDS.flatMap((id) => {
    const p = all.find((x) => x.id === id && x.visible);
    if (!p || !PROJECT_MEDIA[p.id]) return [];
    return [{
      id: p.id,
      icon: p.icon,
      liveUrl: p.liveUrl || "",
      github: p.github || "",
      copy: {
        es: { title: projectTitle(p, "es"), body: projectBody(p, "es") },
        en: { title: projectTitle(p, "en"), body: projectBody(p, "en") },
      },
    }];
  });
  return projects;
}
