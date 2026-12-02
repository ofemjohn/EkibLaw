import { Box, Typography, Link } from '@mui/material';
import { HashLink } from 'react-router-hash-link';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import footerImage from '../assets/footerImage.webp';
import logo2 from '../assets/logo2.svg';

const GOLD = '#D8B482';
const MUTED = 'rgba(255, 255, 255, 0.72)';

const navItems = [
  { label: 'Home', to: '/#home' },
  { label: 'About', to: '/#about-us' },
  { label: 'Services', to: '/#services' },
  { label: 'Blog', to: '/#blog' },
  { label: 'Contact Us', to: '/#contact' },
];

const contactItems = [
  { icon: PhoneOutlinedIcon, text: '(678) 632-0858', href: 'tel:+16786320858' },
  { icon: EmailOutlinedIcon, text: 'ekib@ekibekurelaw.com', href: 'mailto:ekib@ekibekurelaw.com' },
  { icon: PlaceOutlinedIcon, text: 'Atlanta, Georgia' },
];

const socialItems = [
  { icon: FacebookIcon, color: '#4267B2', href: 'https://www.facebook.com/thenaijalawyer', label: 'Facebook' },
  { icon: InstagramIcon, color: '#E4405F', href: 'https://www.instagram.com/thenaijalawyer/', label: 'Instagram' },
  { icon: LinkedInIcon, color: '#0077B5', href: 'https://www.linkedin.com/in/ekib-ekure-89a75665', label: 'LinkedIn' },
];

const headingSx = {
  fontFamily: 'Teachers',
  fontWeight: 600,
  fontSize: '14px',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: GOLD,
  mb: 2.5,
};

const linkSx = {
  fontFamily: 'Teachers',
  fontSize: '16px',
  color: MUTED,
  textDecoration: 'none',
  transition: 'color 0.2s ease',
  '&:hover': { color: '#FFFFFF' },
};

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <Box component="footer" sx={{ position: 'relative', width: '100%', color: '#FFFFFF', overflow: 'hidden', isolation: 'isolate' }}>
      {/* Background image with a dark overlay for legibility */}
      <Box
        component="img"
        src={footerImage}
        alt=""
        loading="lazy"
        sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: -2 }}
      />
      <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(20,20,20,0.78) 0%, rgba(20,20,20,0.9) 100%)', zIndex: -1 }} />

      <Box sx={{ maxWidth: 1300, mx: 'auto', px: { xs: '20px', md: '70px' }, pt: { xs: 7, md: 10 }, pb: 4 }}>
        {/* Columns */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1.5fr 1fr 1.3fr 1fr' },
            gap: { xs: 5, md: 6 },
            alignItems: 'start',
          }}
        >
          {/* Brand */}
          <Box sx={{ gridColumn: { sm: '1 / -1', md: 'auto' } }}>
            {/* The SVG has wide built-in margins, so crop to the visible mark */}
            <Box
              component="img"
              src={logo2}
              alt="Ekib Ekure Law"
              sx={{ width: 300, maxWidth: '100%', height: 72, objectFit: 'cover', objectPosition: 'center', display: 'block', ml: '-18px', mb: 2 }}
            />
            <Typography sx={{ fontFamily: 'Teachers', fontSize: '16px', lineHeight: 1.7, color: MUTED, maxWidth: 340 }}>
              Experienced, client-focused legal counsel in Criminal Defense and Personal Injury for the people of Georgia.
            </Typography>
          </Box>

          {/* Quick links */}
          <Box>
            <Typography component="h3" sx={headingSx}>Quick Links</Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 1.5 }}>
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link component={HashLink} smooth to={item.to} sx={linkSx}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </Box>
          </Box>

          {/* Contact */}
          <Box>
            <Typography component="h3" sx={headingSx}>Contact</Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 1.75 }}>
              {contactItems.map(({ icon: Icon, text, href }) => (
                <Box component="li" key={text} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Icon sx={{ color: GOLD, fontSize: 20, flexShrink: 0 }} />
                  {href ? (
                    <Link href={href} sx={{ ...linkSx, overflowWrap: 'anywhere' }}>{text}</Link>
                  ) : (
                    <Typography sx={{ fontFamily: 'Teachers', fontSize: '16px', color: MUTED }}>{text}</Typography>
                  )}
                </Box>
              ))}
            </Box>
          </Box>

          {/* Social */}
          <Box>
            <Typography component="h3" sx={headingSx}>Follow Us</Typography>
            <Box sx={{ display: 'flex', gap: 1.5 }}>
              {socialItems.map(({ icon: Icon, color, href, label }) => (
                <Box
                  key={label}
                  component="a"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                    '&:hover': { transform: 'translateY(-3px)', boxShadow: `0 0 0 3px ${GOLD}` },
                  }}
                >
                  <Icon sx={{ color, fontSize: 22 }} />
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Bottom bar */}
        <Box
          sx={{
            mt: { xs: 6, md: 8 },
            pt: 3,
            borderTop: '1px solid rgba(255, 255, 255, 0.15)',
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', md: 'center' },
            gap: 1.5,
          }}
        >
          <Typography sx={{ fontFamily: 'Teachers', fontSize: '14px', color: MUTED }}>
            © {year} Ekib Ekure Law LLC. All rights reserved.
          </Typography>
          <Typography sx={{ fontFamily: 'Teachers', fontSize: '14px', color: 'rgba(255, 255, 255, 0.55)', maxWidth: 560, textAlign: { md: 'right' } }}>
            The information on this website is for general information only and is not legal advice.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
