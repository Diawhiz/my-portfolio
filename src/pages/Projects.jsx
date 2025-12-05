import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';

// --- DATA: Project List ---
const projectData = [
  {
    id: 1,
    title: 'E-commerce Platform',
    description: 'Built a full-stack e-commerce application for a retail client using Python, Django, MySQL. Integrated secure payment gateways with 99% uptime. Implemented an automated stock alert and inventory system, reducing stockouts by 30%.',
    imgSrc: 'images/ecommerce.png',
    altText: 'E-commerce Platform screenshot',
    link: 'https://github.com/diawhiz/marketplace-template',
    linkText: 'View on GitHub',
  },
  {
    id: 2,
    title: 'Business Operations Automation',
    description: 'Automated data processing and report generation for a logistics client using Python and JavaScript, cutting processing time by 75%. Developed custom PDF extraction tools, increasing data entry productivity by 75%.',
    imgSrc: 'images/logisticsapp.png',
    altText: 'Business Operations Automation screenshot',
    link: 'https://github.com/diawhiz/logisticsapp',
    linkText: 'View on GitHub',
  },
  {
    id: 3,
    title: 'Responsive Portfolio Website',
    description: 'Created a mobile-optimized portfolio site using HTML5, CSS3, JavaScript, CSS Grid, and Flexbox, achieving 95+ PageSpeed scores. Added interactive animations with vanilla JavaScript, enhancing user engagement.',
    imgSrc: 'images/portfolio.png',
    altText: 'Responsive Portfolio Website screenshot',
    link: 'https://github.com/diawhiz/my_portfolio',
    linkText: 'View on GitHub',
  },
  {
    id: 4,
    title: 'TMGM Website',
    description: 'Created a mobile-optimized website using HTML5, CSS3, JavaScript, bootstrap, achieving 95+ PageSpeed scores. Implementing the use of PDF.js for ebook preview and enabling downloads.',
    imgSrc: 'images/tmgm.png',
    altText: 'TMGM Responsive Website screenshot',
    link: 'https://the-miracle-global-ministries-6e600ef41e2d.herokuapp.com/',
    linkText: 'View Website',
  },
];

const Projects = () => {
  return (
    <>
      <Navbar />
      <main>
        {/* The 'projects-grid' class is targeted by the CSS fix for immediate visibility */}
        <section className="projects-grid">
          <div className="container">
            <h1 className="section-title">My Projects</h1>
            <div className="grid">
              {projectData.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Projects;