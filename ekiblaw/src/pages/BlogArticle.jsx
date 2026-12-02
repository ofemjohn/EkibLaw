import { Navigate, useParams } from 'react-router-dom';
import { Box, Typography, Link } from '@mui/material';
import AboutNav from '../components/AboutNav';
import BlogPost from '../components/BlogPost';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import blogPosts from '../data/blogPosts';

const GREEN = '#447F6D';
const DARK = '#3D3D3D';
const BODY = '#4F4F4F';

const bodyText = {
  fontFamily: 'Teachers',
  color: BODY,
  fontSize: { xs: '17px', md: '19px' },
  lineHeight: 1.75,
};

const BlogArticle = () => {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug && p.sections);

  if (!post) return <Navigate to="/" replace />;

  return (
    <>
      {/* Hero */}
      <Box sx={{ backgroundColor: '#1E1E1E', padding: { xs: '20px', md: '45px 70px' }, color: '#FFFFFF' }}>
        <AboutNav />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.4fr 1fr' },
            gap: { xs: 4, md: 8 },
            alignItems: 'center',
            mt: { xs: 4, md: 6 },
          }}
        >
          <Box>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
              <Box sx={{ backgroundColor: GREEN, color: '#FFFFFF', fontFamily: 'Teachers', fontWeight: 600, fontSize: '13px', letterSpacing: '0.06em', textTransform: 'uppercase', px: 1.75, py: 0.6, borderRadius: '999px' }}>
                {post.category}
              </Box>
              <Typography sx={{ fontFamily: 'Teachers', fontSize: '15px', color: 'rgba(255,255,255,0.75)' }}>
                {post.date} · {post.readTime}
              </Typography>
            </Box>
            <Typography component="h1" sx={{ fontFamily: 'Teachers', fontWeight: 700, fontSize: { xs: '32px', md: '48px' }, lineHeight: 1.15 }}>
              {post.title}
            </Typography>
            <Typography sx={{ fontFamily: 'Teachers', fontSize: { xs: '17px', md: '20px' }, lineHeight: 1.6, color: 'rgba(255,255,255,0.8)', mt: 2.5 }}>
              {post.content}
            </Typography>
            <Typography sx={{ fontFamily: 'Teachers', fontSize: '15px', color: 'rgba(255,255,255,0.65)', mt: 3 }}>
              By Ekib Ekure Law
            </Typography>
          </Box>
          <Box
            sx={{
              height: { xs: 320, md: 460 },
              backgroundImage: `url(${post.image})`,
              backgroundSize: 'cover',
              backgroundPosition: post.imagePosition || 'center',
              borderRadius: '360px 360px 0 0',
              boxShadow: '0 0 15px 10px rgba(0, 0, 0, 0.2)',
              mb: { xs: -2, md: -6 },
            }}
          />
        </Box>
      </Box>

      {/* Article */}
      <Box sx={{ backgroundColor: '#F8F8F8', padding: { xs: '48px 20px', md: '96px 70px 48px' } }}>
        <Box component="article" sx={{ maxWidth: 760, mx: 'auto' }}>
          {post.sections.map((section, i) => (
            <Box key={i} sx={{ mb: 4 }}>
              {section.heading && (
                <Typography component="h2" sx={{ fontFamily: 'Teachers', fontWeight: 700, color: DARK, fontSize: { xs: '24px', md: '28px' }, mb: 1.5, pl: 2, borderLeft: `5px solid ${GREEN}` }}>
                  {section.heading}
                </Typography>
              )}
              {section.paragraphs?.map((text, j) => (
                <Typography key={j} sx={{ ...bodyText, mb: 2 }}>
                  {text}
                </Typography>
              ))}
              {section.bullets && (
                <Box component="ul" sx={{ pl: 3, m: 0, '& li::marker': { color: GREEN } }}>
                  {section.bullets.map((text, j) => {
                    // Bold a short "Label:" lead-in, e.g. "Seat belts: ..."
                    const match = text.match(/^([^:.]{2,30}):\s(.*)$/);
                    return (
                      <Typography component="li" key={j} sx={{ ...bodyText, mb: 1.25 }}>
                        {match ? (
                          <>
                            <Box component="strong" sx={{ color: DARK }}>{match[1]}:</Box> {match[2]}
                          </>
                        ) : (
                          text
                        )}
                      </Typography>
                    );
                  })}
                </Box>
              )}
            </Box>
          ))}

          {/* Sources & disclaimer */}
          <Box sx={{ mt: 6, p: { xs: 3, md: 4 }, backgroundColor: '#FFFFFF', borderRadius: '16px', border: '1px solid rgba(0,0,0,0.06)' }}>
            <Typography sx={{ fontFamily: 'Teachers', fontWeight: 700, color: DARK, fontSize: '18px', mb: 1.5 }}>
              Sources
            </Typography>
            <Box component="ul" sx={{ pl: 2.5, m: 0 }}>
              {post.sources.map((s) => (
                <Typography component="li" key={s.href} sx={{ fontFamily: 'Teachers', fontSize: '15px', lineHeight: 1.6, mb: 0.75 }}>
                  <Link href={s.href} target="_blank" rel="noopener noreferrer" sx={{ color: GREEN }}>
                    {s.label}
                  </Link>
                </Typography>
              ))}
            </Box>
            <Typography sx={{ fontFamily: 'Teachers', fontSize: '14px', color: '#7A7A7A', mt: 2.5, lineHeight: 1.6 }}>
              This article is for general information only and is not legal advice. Reading it does not create an attorney-client relationship. For advice about your situation, contact an attorney.
            </Typography>
          </Box>
        </Box>

        <Box sx={{ mt: 4 }}>
          <BlogPost />
        </Box>
      </Box>

      <ContactSection />
      <Footer />
    </>
  );
};

export default BlogArticle;
