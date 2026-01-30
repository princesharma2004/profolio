import { motion } from 'framer-motion';

const ExperienceItem = ({ role, company, company_url, start_date, end_date, description, index }) => (
    <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.1 }}
        viewport={{ once: true }}
        className="relative pl-8 pb-12 border-l border-border last:pb-0"
    >
        <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background" />

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
            <h3 className="text-xl font-bold">{role}</h3>
            <span className="text-sm text-muted-foreground font-medium bg-secondary/50 px-2 py-1 rounded">
                {start_date} - {end_date || 'Present'}
            </span>
        </div>

        <div className="mb-4">
            {company_url ? (
                <a href={company_url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">
                    {company}
                </a>
            ) : (
                <span className="text-foreground font-medium">{company}</span>
            )}
        </div>

        <ul className="list-disc list-outside ml-4 space-y-2 text-muted-foreground">
            {description.map((point, i) => (
                <li key={i}>{point}</li>
            ))}
        </ul>
    </motion.div>
);

const ExperienceList = () => {
    const experiences = [
        {
            role: "Senior Full Stack Engineer",
            company: "Tech Solutions Inc.",
            company_url: "#",
            start_date: "2023",
            end_date: null,
            description: [
                "Led the migration of legacy monolith to microservices architecture using FastAPI and Docker, reducing deployment time by 40%.",
                "Mentored junior developers and established code quality standards including automated testing and CI/CD pipelines.",
                "Designed and implemented high-performance real-time features using WebSockets and Redis."
            ]
        },
        {
            role: "Software Developer",
            company: "Creative Agency",
            company_url: "#",
            start_date: "2021",
            end_date: "2023",
            description: [
                "Developed custom e-commerce solutions for 15+ clients using React and Node.js.",
                "Optimized frontend performance, achieving 95+ Lighthouse scores across all client sites.",
                "Collaborated closely with designers to implement pixel-perfect responsive UIs."
            ]
        }
    ];

    return (
        <section>
            <div className="mb-10 text-center">
                <h2 className="text-3xl font-bold tracking-tight mb-2">Professional Experience</h2>
                <p className="text-muted-foreground">My journey in the software industry.</p>
            </div>

            <div className="max-w-3xl mx-auto">
                {experiences.map((exp, idx) => (
                    <ExperienceItem key={idx} {...exp} index={idx} />
                ))}
            </div>
        </section>
    );
};

export default ExperienceList;
