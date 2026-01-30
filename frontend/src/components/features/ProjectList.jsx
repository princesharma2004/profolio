import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { Github, ExternalLink, Code } from 'lucide-react';

const ProjectCard = ({ project, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        viewport={{ once: true }}
        className="group relative bg-card rounded-xl border overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full"
    >
        <div className="aspect-video bg-muted relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
            {/* Placeholder for project image */}
            <div className="w-full h-full flex items-center justify-center text-muted-foreground bg-secondary">
                <Code className="h-12 w-12 opacity-20" />
            </div>
        </div>

        <div className="p-6 flex flex-col flex-1">
            <div className="mb-4">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-muted-foreground text-sm line-clamp-3">{project.description}</p>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
                {project.tech_stack.map(tech => (
                    <span key={tech} className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md font-medium">
                        {tech}
                    </span>
                ))}
            </div>

            <div className="mt-auto flex gap-3 pt-4 border-t">
                {project.github_url && (
                    <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="flex-1">
                        <Button variant="outline" className="w-full h-9 text-xs">
                            <Github className="mr-2 h-3.5 w-3.5" /> Source
                        </Button>
                    </a>
                )}
                {project.live_url && (
                    <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="flex-1">
                        <Button className="w-full h-9 text-xs">
                            <ExternalLink className="mr-2 h-3.5 w-3.5" /> Live Demo
                        </Button>
                    </a>
                )}
            </div>
        </div>
    </motion.div>
);

const ProjectList = () => {
    // Mock data
    const projects = [
        {
            title: "E-Commerce Dashboard",
            description: "A comprehensive analytics dashboard for online retailers. Features real-time sales tracking, inventory management, and customer insights using advanced data visualization.",
            tech_stack: ["React", "FastAPI", "MongoDB", "Recharts"],
            github_url: "#",
            live_url: "#"
        },
        {
            title: "Task Management API",
            description: "Scalable backend service for collaborative task management. Implements WebSocket for real-time updates and Redis for caching to ensure high performance.",
            tech_stack: ["Python", "Django", "Redis", "Docker"],
            github_url: "#",
            live_url: "#"
        },
        {
            title: "AI Content Generator",
            description: "SaaS application that helps marketers generate blog posts using LLMs. Integrated with Stripe for payments and implemented user authentication.",
            tech_stack: ["Next.js", "OpenAI API", "Tailwind"],
            github_url: "#",
            live_url: "#"
        }
    ];

    return (
        <section>
            <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight mb-2">Featured Projects</h2>
                    <p className="text-muted-foreground">A selection of my best work.</p>
                </div>
                <Button variant="ghost">View All Projects &rarr;</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, idx) => (
                    <ProjectCard key={idx} project={project} index={idx} />
                ))}
            </div>
        </section>
    );
};

export default ProjectList;
