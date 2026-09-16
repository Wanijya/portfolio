import PageTransition from '../components/ui/PageTransition';
import Seo from '../components/ui/Seo';
import TextReveal from '../components/ui/TextReveal';
import Button from '../components/ui/Button';
import MorphingBlob from '../components/svg/MorphingBlob';

export default function NotFound() {
  return (
    <PageTransition>
      <Seo title="404" />
      <section className="section" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: '-10%', top: '10%', width: 'clamp(280px, 40vw, 600px)', opacity: 0.35, filter: 'blur(60px)', pointerEvents: 'none' }}>
          <MorphingBlob seed={5} colors={['#ff6b9d', '#7c5cff']} />
        </div>
        <div className="container" style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <span className="eyebrow">Error 404</span>
          <TextReveal as="h1" className="display display--xl" mode="chars" stagger={0.05}>Lost?</TextReveal>
          <p className="lead muted" style={{ maxWidth: '40ch' }}>The page you are looking for drifted off into space. Let&apos;s get you back home.</p>
          <div><Button to="/">Back to home</Button></div>
        </div>
      </section>
    </PageTransition>
  );
}
