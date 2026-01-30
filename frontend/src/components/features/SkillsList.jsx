import { motion } from 'framer-motion';

const SkillTag = ({ name, proficiency }) => (
    <div className="flex flex-col gap-1">
        <div className="flex justify-between text-sm font-medium">
            <span>{name}</span>
            <span className="text-muted-foreground">{proficiency}%</span>
        </div>
        <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
            <motion.div
                className="h-full bg-primary"
                initial={{ width: 0 }}
                whileInView={{ width: `${proficiency}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                viewport={{ once: true }}
            />
        </div>
    </div>
);

const SkillsList = () => {
    // Mock data - replace with API call
    const categories = {
        "Languages": [
            { name: "Python", proficiency: 95 },
            { name: "JavaScript/TypeScript", proficiency: 90 },
        ],
        "Frameworks": [
            { name: "FastAPI", proficiency: 95 },
            { name: "React", proficiency: 85 },
            { name: "Tailwind CSS", proficiency: 90 },
        ],
        "Tools & Systems": [
            { name: "Docker", proficiency: 80 },
            { name: "MongoDB", proficiency: 85 },
            { name: "Git", proficiency: 90 },
        ]
    };

    return (
        <section>
            <div className="mb-10 text-center">
                <h2 className="text-3xl font-bold tracking-tight mb-2">Technical Skills</h2>
                <p className="text-muted-foreground">My technical toolbelt for building scalable applications.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Object.entries(categories).map(([category, skills]) => (
                    <motion.div
                        key={category}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-card border rounded-xl p-6 shadow-sm"
                    >
                        <h3 className="text-xl font-semibold mb-6 text-primary">{category}</h3>
                        <div className="space-y-4">
                            {skills.map((skill) => (
                                <SkillTag key={skill.name} {...skill} />
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default SkillsList;
