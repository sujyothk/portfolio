import Layout from '../components/MyLayout';
import Eye from '../components/Eye';
import Seo from '../components/Seo';
import profile from '../data/profile';

function Entries({ title, items }) {
  if (!items?.length) return null;
  return (
    <section>
      <h2>{title}</h2>
      {items.map(({ role, place, dates, work }) => (
        <div className="entry" key={role + place}>
          <h3>{role}</h3>
          <p className="where">{place}<br />{dates}</p>
          {work.map(([name, text]) => (
            <p key={text}>{name && <strong>{name}. </strong>}{text}</p>
          ))}
        </div>
      ))}
    </section>
  );
}

export default function About() {
  const skills = profile.certification
    ? [...profile.skills, ['Certification', profile.certification]]
    : profile.skills;
  return (
    <Layout>
      <Seo title="About" path="/about" description={`${profile.name}. ${profile.headline}`} />
      <div className="about">
        <div className="aboutEye"><Eye /></div>
        <h1>{profile.headline}</h1>
        {profile.bio.map((text) => <p key={text}>{text}</p>)}
        <div className="links">
          {profile.email && <a href={`mailto:${profile.email}`}>Email</a>}
          {profile.links.map(([label, url]) => <a key={url} href={url}>{label}</a>)}
        </div>
        <Entries title="Experience" items={profile.experience} />
        <Entries title="Education" items={profile.education} />
        {skills.length > 0 && (
          <section>
            <h2>Skills</h2>
            <dl>
              {skills.map(([label, text]) => (
                <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </Layout>
  );
}
