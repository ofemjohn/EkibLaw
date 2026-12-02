import { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  TextField,
  Button,
  Snackbar,
  CircularProgress,
  Divider,
} from '@mui/material';
import MuiAlert from '@mui/material/Alert';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

import contactBackground from '../assets/contactsectionbackground.webp';

const GREEN = '#447F6D';
const ORANGE = '#EFAE64';
const DARK = '#3D3D3D';
const BODY = '#4F4F4F';
const LIGHT_GREEN = '#A9D5B8';

const directContacts = [
  {
    icon: EmailOutlinedIcon,
    label: 'Email',
    value: 'ekib@ekibekurelaw.com',
    href: 'mailto:ekib@ekibekurelaw.com',
  },
  {
    icon: PhoneOutlinedIcon,
    label: 'Telephone',
    value: '(678) 632-0858',
    href: 'tel:+16786320858',
  },
];

const socialLinks = [
  {
    icon: InstagramIcon,
    label: 'Instagram',
    value: '@thenaijalawyer',
    color: '#E4405F',
    href: 'https://www.instagram.com/thenaijalawyer/',
  },
  {
    icon: FacebookIcon,
    label: 'Facebook',
    value: '@thenaijalawyer',
    color: '#4267B2',
    href: 'https://www.facebook.com/thenaijalawyer',
  },
  {
    icon: LinkedInIcon,
    label: 'LinkedIn',
    value: 'Ekib Ekure',
    color: '#0077B5',
    href: 'https://www.linkedin.com/in/ekib-ekure-89a75665',
  },
];

const emptyForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

const fieldSx = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    backgroundColor: '#FAFAFA',
    fontFamily: 'Teachers',
    transition: 'background-color 0.2s ease, box-shadow 0.2s ease',
    '& fieldset': { borderColor: '#E3E3E3' },
    '&:hover fieldset': { borderColor: LIGHT_GREEN },
    '&.Mui-focused': {
      backgroundColor: '#FFFFFF',
      boxShadow: `0 0 0 4px rgba(68, 127, 109, 0.12)`,
    },
    '&.Mui-focused fieldset': { borderColor: GREEN, borderWidth: '1.5px' },
  },
  '& .MuiInputLabel-root': { fontFamily: 'Teachers', color: BODY },
  '& .MuiInputLabel-root.Mui-focused': { color: GREEN },
};

const cardSx = {
  backgroundColor: 'rgba(255, 255, 255, 0.92)',
  backdropFilter: 'blur(6px)',
  borderRadius: '16px',
  border: '1px solid rgba(0, 0, 0, 0.06)',
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.06)',
};

const ContactSection = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ open: false, severity: 'success', message: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('https://api.sheetbest.com/sheets/f4321c7e-e228-442a-a2a5-2ddba74f31bd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Something went wrong');

      setToast({ open: true, severity: 'success', message: 'Your message has been sent successfully!' });
      setFormData(emptyForm);
    } catch (error) {
      console.error('Error:', error);
      setToast({ open: true, severity: 'error', message: 'Failed to send your message. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const closeToast = () => setToast((prev) => ({ ...prev, open: false }));

  return (
    <Box
      id="contact"
      sx={{
        backgroundImage: `url(${contactBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: { xs: '48px 20px', md: '80px 70px' },
        position: 'relative',
        fontFamily: 'Teachers',
      }}
    >
      <Grid container spacing={{ xs: 4, md: 6 }} sx={{ position: 'relative', zIndex: 1 }}>
        {/* Left Column: Contact Info */}
        <Grid item xs={12} md={5}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Divider orientation="vertical" sx={{ height: { xs: 40, md: 58 }, backgroundColor: GREEN, width: '5px' }} />
            <Typography variant="h4" sx={{ fontFamily: 'Teachers', fontWeight: 700, color: DARK }}>
              Contact Us
            </Typography>
          </Box>
          <Typography sx={{ fontFamily: 'Teachers', color: BODY, fontSize: { xs: '16px', md: '18px' }, lineHeight: 1.7, mb: 4, maxWidth: 440 }}>
            Have a legal question or need representation? Reach out directly or send us a message and we&apos;ll get back to you.
          </Typography>

          {/* Direct contact */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {directContacts.map(({ icon: Icon, label, value, href }) => (
              <Box
                key={label}
                component="a"
                href={href}
                sx={{
                  ...cardSx,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: { xs: 2, md: 2.5 },
                  textDecoration: 'none',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    borderColor: LIGHT_GREEN,
                    boxShadow: '0 14px 34px rgba(68, 127, 109, 0.15)',
                  },
                  '&:hover .contact-arrow': { opacity: 1, transform: 'translateX(0)' },
                }}
              >
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    flexShrink: 0,
                    borderRadius: '14px',
                    backgroundColor: 'rgba(68, 127, 109, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon sx={{ color: GREEN, fontSize: 26 }} />
                </Box>
                <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                  <Typography sx={{ fontFamily: 'Teachers', fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: GREEN }}>
                    {label}
                  </Typography>
                  <Typography sx={{ fontFamily: 'Teachers', fontSize: { xs: '16px', md: '18px' }, fontWeight: 600, color: DARK, overflowWrap: 'anywhere' }}>
                    {value}
                  </Typography>
                </Box>
                <ArrowForwardRoundedIcon
                  className="contact-arrow"
                  sx={{ color: GREEN, opacity: 0, transform: 'translateX(-6px)', transition: 'all 0.2s ease', display: { xs: 'none', sm: 'block' } }}
                />
              </Box>
            ))}
          </Box>

          {/* Social links */}
          <Typography sx={{ fontFamily: 'Teachers', fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: BODY, mt: 4, mb: 1.5 }}>
            Follow us
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
            {socialLinks.map(({ icon: Icon, label, value, color, href }) => (
              <Box
                key={label}
                component="a"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label}: ${value}`}
                sx={{
                  ...cardSx,
                  borderRadius: '999px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  py: 1,
                  pl: 1.25,
                  pr: 2,
                  textDecoration: 'none',
                  transition: 'transform 0.2s ease, border-color 0.2s ease',
                  '&:hover': { transform: 'translateY(-2px)', borderColor: color },
                }}
              >
                <Icon sx={{ color, fontSize: 24 }} />
                <Typography sx={{ fontFamily: 'Teachers', fontSize: '15px', fontWeight: 500, color: DARK }}>
                  {value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Grid>

        {/* Right Column: Contact Form */}
        <Grid item xs={12} md={7}>
          <Box sx={{ ...cardSx, p: { xs: 3, md: 5 } }}>
            <Typography variant="h5" sx={{ fontFamily: 'Teachers', fontWeight: 700, color: GREEN }}>
              Get in Touch with Us
            </Typography>
            <Typography sx={{ fontFamily: 'Teachers', color: BODY, fontSize: { xs: '16px', md: '18px' }, mt: 0.5, mb: 3 }}>
              Fill out this form to set up a free consultation.
            </Typography>

            <form onSubmit={handleSubmit}>
              <Grid container spacing={2.5}>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth sx={fieldSx} label="First Name" name="firstName" autoComplete="given-name" value={formData.firstName} onChange={handleInputChange} required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth sx={fieldSx} label="Last Name" name="lastName" autoComplete="family-name" value={formData.lastName} onChange={handleInputChange} required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth sx={fieldSx} type="email" label="Email Address" name="email" autoComplete="email" value={formData.email} onChange={handleInputChange} required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth sx={fieldSx} type="tel" label="Phone Number" name="phone" autoComplete="tel" value={formData.phone} onChange={handleInputChange} required />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth sx={fieldSx} label="Subject" name="subject" value={formData.subject} onChange={handleInputChange} required />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth sx={fieldSx} label="Your Message" name="message" value={formData.message} onChange={handleInputChange} multiline minRows={5} required />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    disableElevation
                    disabled={loading}
                    endIcon={loading ? null : <SendRoundedIcon />}
                    sx={{
                      fontFamily: 'Teachers',
                      fontWeight: 600,
                      fontSize: '16px',
                      letterSpacing: '0.04em',
                      backgroundColor: ORANGE,
                      color: '#000',
                      py: 1.75,
                      borderRadius: '12px',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease',
                      '&:hover': {
                        backgroundColor: ORANGE,
                        filter: 'brightness(0.95)',
                        transform: 'translateY(-1px)',
                        boxShadow: '0 10px 24px rgba(239, 174, 100, 0.4)',
                      },
                      '&.Mui-disabled': { backgroundColor: ORANGE, color: '#000', opacity: 0.75 },
                    }}
                  >
                    {loading ? <CircularProgress size={24} sx={{ color: '#000' }} /> : 'Submit'}
                  </Button>
                </Grid>
              </Grid>
            </form>
          </Box>

          <Snackbar open={toast.open} autoHideDuration={6000} onClose={closeToast} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
            <MuiAlert elevation={6} variant="filled" severity={toast.severity} onClose={closeToast} sx={{ fontFamily: 'Teachers' }}>
              {toast.message}
            </MuiAlert>
          </Snackbar>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ContactSection;
