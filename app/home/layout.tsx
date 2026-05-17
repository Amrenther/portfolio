import { ReactNode } from "react";

const HomeLayout = ({ children }: { children: React.ReactNode }) => {


    return(
        <div className="home-layout">
            {children}
        </div>
    )

}

export default HomeLayout;