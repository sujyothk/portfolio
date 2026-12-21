import ProjectsCarousel from '../components/ProjectsCarousel';
import Seo from '../components/Seo';

export default function Index({ introDone }) {
  return (
    <>
      <Seo description="Apps and projects by Sujyoth Karkera, data engineer and app tinkerer." />
      <h1 className="srOnly">Sujyoth Karkera’s projects</h1>
      <ProjectsCarousel ready={introDone} />
    </>
  );
}
