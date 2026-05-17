import { ReactNode } from "react";

const SkillsLayout = ({ children }: { children: React.ReactNode }) => {


    return(
        <div className="skills-layout">
            {children}
        </div>
    )

}

export default SkillsLayout;