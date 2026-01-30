import Hero from '../../components/layout/Hero';
import SkillsList from '../../components/features/SkillsList';
import ProjectList from '../../components/features/ProjectList';
import ExperienceList from '../../components/features/ExperienceList';
import ContactForm from '../../components/features/ContactForm';

const Home = () => {
    return (
        <div className="space-y-20 pb-20">
            <Hero />
            <div id="skills" className="container mx-auto px-4">
                <SkillsList />
            </div>
            <div id="projects" className="container mx-auto px-4">
                <ProjectList />
            </div>
            <div id="experience" className="container mx-auto px-4">
                <ExperienceList />
            </div>
            <div id="contact" className="container mx-auto px-4 max-w-2xl">
                <ContactForm />
            </div>
        </div>
    );
};

export default Home;
