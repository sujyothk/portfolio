import Layout from '../components/MyLayout';
import Eye from '../components/Eye';
import Seo from '../components/Seo';
import profile from '../data/profile';

export default function About() {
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
      </div>
    </Layout>
  );
}
