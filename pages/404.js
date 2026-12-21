import Link from 'next/link';
import Layout from '../components/MyLayout';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <Layout>
      <Seo title="Page not found" description="This page does not exist." />
      <div className="about">
        <h1>This page doesn’t exist.</h1>
        <div className="links"><Link href="/">See my projects</Link></div>
      </div>
    </Layout>
  );
}
