import { ReactNode } from "react";
import HomeLayout from "../home/layout";

const EducationLayout = ({ children }: { children: React.ReactNode }) => {


    return(
        <div className="education-layout">
            {children}
        </div>
    )

}

export default EducationLayout;