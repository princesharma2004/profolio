import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative pt-20 pb-32 overflow-hidden">
            <div className="container px-4 mx-auto flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 mb-10 md:mb-0">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-secondary-foreground font-semibold tracking-wide uppercase text-sm mb-4">
                            Full Stack Developer
                        </h2>
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight text-foreground">
                            Building digital <br />
                            <span className="text-primary">products</span>, not just code.
                        </h1>
                        <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
                            I specialize in building high-performance web applications that solve real business problems.
                            Bridging the gap between engineering and design.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button className="h-12 px-8 text-base shadow-lg shadow-primary/25">
                                View My Work <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                            <Button variant="outline" className="h-12 px-8 text-base">
                                Download Resume <Download className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    </motion.div>
                </div>

                <div className="md:w-1/2 relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="relative z-10"
                    >
                        {/* Abstract visual or profile image here */}
                        <div className="w-full aspect-square max-w-md mx-auto bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-2xl border border-border p-6 backdrop-blur-sm relative overflow-hidden">
                            <div className="absolute inset-0 bg-grid-slate-200/50 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-800/50"></div>
                            <div className="relative z-10 flex items-center justify-center h-full text-muted-foreground">
                                [Profile / Hero Image Placeholder]
                                <br />
                                Generate with AI or user upload
                            </div>
                        </div>

                        {/* Decorative elements */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
                        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
