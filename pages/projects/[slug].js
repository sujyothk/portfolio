import Link from 'next/link';
import Art from '../../components/Art';
import Layout from '../../components/MyLayout';
import Seo from '../../components/Seo';
import projects from '../../data/projects';

export default function Project({ slug }) {
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <Layout ink={project.ink}>
      <Seo title={project.title} description={project.intro} path={`/projects/${slug}`} />
      <article key={slug}>
        <div className="hero" style={{ '--bg': project.color, backgroundColor: project.color, color: project.ink }}>
          <Art slug={slug} />
          <h1 className="title">{project.title}</h1>
          <p className="tagline">{project.tagline}</p>
        </div>

        <div className="body">
          <p className="intro">{project.intro}</p>
          <p className="meta">
            {[project.year, project.platform, project.team].filter(Boolean).join(' · ')}
          </p>
          <div className="features">
            {project.features.map(([heading, text]) => (
              <section key={heading}>
                <h2>{heading}</h2>
                <p>{text}</p>
              </section>
            ))}
          </div>
          <h2>Built with</h2>
          <p>{project.stack.join(', ')}</p>
          <div className="links"><a href={project.repo}>View the code</a></div>
        </div>

        <Link className="next" href={`/projects/${next.slug}`} style={{ backgroundColor: next.color, color: next.ink }}>
          <span className="tagline">Next project</span>
          <span className="title">{next.title}</span>
        </Link>
      </article>
    </Layout>
  );
}

export const getStaticPaths = () => ({
  paths: projects.map(({ slug }) => ({ params: { slug } })),
  fallback: false,
});

export const getStaticProps = ({ params }) => ({ props: { slug: params.slug } });
