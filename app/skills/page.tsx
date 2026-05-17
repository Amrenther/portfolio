const SkillsPage = () => {

    const skills = [
        { name: "React JS", image: "react-svgrepo-com.svg" },
        { name: "Redux", image: "redux-svgrepo-com.svg" },
        { name: "Python", image: "python-svgrepo-com.svg" },
        { name: "Java", image: "java-svgrepo-com.svg" },
        { name: "SQL", image: "sql-database-sql-azure-svgrepo-com.svg" },
        { name: "HTML", image: "html5-svgrepo-com.svg" },
        { name: "CSS", image: "css3-svgrepo-com.svg" },
        { name: "Tailwind CSS", image: "tailwind-svgrepo-com.svg" },
        { name: "Next JS", image: "next-js-svgrepo-com.svg" },
        { name: "PostgreSQL", image: "postgresql-logo-svgrepo-com.svg" },
        { name: "Figma", image: "figma-svgrepo-com.svg" },
        { name: "WordPress", image: "wordpress-svgrepo-com.svg" },
        { name: "Git", image: "git-svgrepo-com.svg" },
        { name: "Github", image: "github-color-svgrepo-com.svg" },
        { name: "Vercel", image: "vercel-svgrepo-com.svg" },
        { name: "JavaScript", image: "javascript-svgrepo-com.svg" },
        { name: "TypeScript", image: "typescript-logo-svgrepo-com.svg" },
        { name: "MySQL", image: "mysql-logo-svgrepo-com.svg" },
        { name: "Spline", image: "spline.jpg" },
        { name: "React Bits", image: "react-bits.png" },
    ];

    return(     

        <div className="w-full min-h-screen px-4 sm:px-6 md:px-8 lg:px-10 py-8 md:py-12">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black text-center mb-8 md:mb-12">
                    Skills & Abilities
                </h1>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
                    {skills.map((skill, index) => (
                        <div 
                            key={index}
                            className="bg-slate-900 p-4 sm:p-6 md:p-8 rounded-lg text-center text-white hover:bg-slate-800 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                        >
                            <img 
                                src={skill.image} 
                                alt={skill.name} 
                                className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 mx-auto mb-2 md:mb-3 object-contain"
                            />
                            <p className="text-sm sm:text-base md:text-lg font-semibold">
                                {skill.name}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    
    )
}
export default SkillsPage;