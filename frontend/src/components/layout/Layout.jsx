import { Link } from 'react-router-dom';
import { Outlet } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="font-bold text-xl tracking-tight">
                    Portfolio<span className="text-primary">.</span>
                </Link>
                <div className="flex gap-6 text-sm font-medium">
                    <Link to="/" className="hover:text-primary transition-colors">Work</Link>
                    <Link to="/" className="hover:text-primary transition-colors">Skills</Link>
                    <Link to="/" className="hover:text-primary transition-colors">Experience</Link>
                    <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors">
                        Contact Me
                    </button>
                </div>
            </div>
        </nav>
    );
};

const Footer = () => {
    return (
        <footer className="border-t py-8 mt-20">
            <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
                <p>© {new Date().getFullYear()} Professional Portfolio. Built with React & FastAPI.</p>
            </div>
        </footer>
    );
};

const Layout = () => {
    return (
        <div className="min-h-screen flex flex-col font-sans text-foreground bg-background">
            <Navbar />
            <main className="flex-1">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
