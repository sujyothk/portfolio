import Header from './Header';

export default function Layout({ children, ink }) {
  return (
    <>
      <Header ink={ink} />
      <main>{children}</main>
    </>
  );
}
