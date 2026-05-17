import { ReactNode } from "react";
import SkillsLayout from "../skills/layout";

const ProjectsLayout = ({ children }: { children: React.ReactNode }) => {


    return(
        <div className="projects-layout">
            {children}
        </div>
    )

}

export default ProjectsLayout;