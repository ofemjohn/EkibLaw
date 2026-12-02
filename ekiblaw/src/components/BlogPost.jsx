import { useCallback, useEffect, useRef, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Typography, Divider, IconButton } from '@mui/material';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import blogPosts from '../data/blogPosts';

const GREEN = '#447F6D';
const ORANGE = '#EFAE64';
const DARK = '#3D3D3D';
const BODY = '#4F4F4F';

const clamp = (lines) => ({
  display: '-webkit-box',
  WebkitLineClamp: lines,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
});

const BlogPostCard = ({ image, imagePosition, title, content, route, category, date, readTime, isNew }) => (
  <Box
    component={RouterLink}
    to={route}
    sx={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      textDecoration: 'none',
      backgroundColor: '#FFFFFF',
      borderRadius: '16px',
      overflow: 'hidden',
      border: '1px solid rgba(0, 0, 0, 0.06)',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.06)',
      textAlign: 'left',
      transition: 'transform 0.25s ease, box-shadow 0.25s ease',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 18px 40px rgba(68, 127, 109, 0.18)',
      },
      '&:hover img': { transform: 'scale(1.05)' },
      '&:hover .read-more svg': { transform: 'translateX(4px)' },
      '&:focus-visible': { outline: `3px solid ${GREEN}`, outlineOffset: '2px' },
    }}
  >
    <Box sx={{ position: 'relative', height: 200, overflow: 'hidden', backgroundColor: '#EEE' }}>
      <Box
        component="img"
        src={image}
        alt=""
        loading="lazy"
        sx={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: imagePosition || 'center',
          transition: 'transform 0.4s ease',
          display: 'block',
        }}
      />
      <Box sx={{ position: 'absolute', top: 14, left: 14, display: 'flex', gap: 1 }}>
        {category && (
          <Box sx={{ backgroundColor: 'rgba(255,255,255,0.95)', color: GREEN, fontFamily: 'Teachers', fontWeight: 600, fontSize: '12px', letterSpacing: '0.06em', textTransform: 'uppercase', px: 1.5, py: 0.5, borderRadius: '999px' }}>
            {category}
          </Box>
        )}
        {isNew && (
          <Box sx={{ backgroundColor: ORANGE, color: '#000', fontFamily: 'Teachers', fontWeight: 700, fontSize: '12px', letterSpacing: '0.06em', textTransform: 'uppercase', px: 1.5, py: 0.5, borderRadius: '999px' }}>
            New
          </Box>
        )}
      </Box>
    </Box>

    <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
      {date && (
        <Typography sx={{ fontFamily: 'Teachers', fontSize: '13px', color: '#7A7A7A', mb: 1 }}>
          {date}{readTime ? ` · ${readTime}` : ''}
        </Typography>
      )}
      <Typography sx={{ fontFamily: 'Teachers', fontWeight: 700, fontSize: '19px', lineHeight: 1.35, color: DARK, mb: 1.25, ...clamp(2) }}>
        {title}
      </Typography>
      <Typography sx={{ fontFamily: 'Teachers', fontSize: '15px', lineHeight: 1.6, color: BODY, mb: 2.5, ...clamp(3) }}>
        {content}
      </Typography>
      <Box
        className="read-more"
        sx={{ mt: 'auto', display: 'inline-flex', alignItems: 'center', gap: 0.75, color: GREEN, fontFamily: 'Teachers', fontWeight: 600, fontSize: '15px', '& svg': { transition: 'transform 0.2s ease' } }}
      >
        Read article <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
      </Box>
    </Box>
  </Box>
);

const arrowSx = {
  width: 44,
  height: 44,
  border: `1.5px solid ${GREEN}`,
  color: GREEN,
  backgroundColor: '#FFFFFF',
  transition: 'all 0.2s ease',
  '&:hover': { backgroundColor: GREEN, color: '#FFFFFF' },
};

const AUTOPLAY_MS = 4500;
const GAP = 24;

const BlogSection = () => {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [pageCount, setPageCount] = useState(blogPosts.length);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const activeRef = useRef(0);
  const pageCountRef = useRef(blogPosts.length);
  const reducedMotionRef = useRef(false);
  const resumeTimer = useRef(null);
  const snapTimer = useRef(null);

  // Scroll so that card `index` sits at the start of the row.
  const goTo = useCallback((index) => {
    const track = trackRef.current;
    const cards = track?.children;
    if (!cards?.length) return;
    const target = cards[Math.max(0, Math.min(index, cards.length - 1))];
    const left = target.offsetLeft - cards[0].offsetLeft;
    // iOS Safari can ignore smooth programmatic scrolling on scroll-snap
    // containers, so lift snapping while the move happens.
    track.style.scrollSnapType = 'none';
    track.scrollTo({ left, behavior: reducedMotionRef.current ? 'auto' : 'smooth' });
    window.clearTimeout(snapTimer.current);
    snapTimer.current = window.setTimeout(() => { track.style.scrollSnapType = ''; }, 800);
  }, []);

  const next = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
    goTo(atEnd || activeRef.current >= pageCountRef.current - 1 ? 0 : activeRef.current + 1);
  }, [goTo]);

  const prev = () => {
    goTo(activeRef.current <= 0 ? pageCountRef.current - 1 : activeRef.current - 1);
  };

  // Track which card is first in view, and how many "pages" there are.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const update = () => {
      const cards = track.children;
      if (cards.length < 2) return;
      const step = cards[1].offsetLeft - cards[0].offsetLeft;
      const visible = Math.max(1, Math.round((track.clientWidth + GAP) / step));
      const pages = Math.max(1, blogPosts.length - visible + 1);
      const current = Math.min(pages - 1, Math.round(track.scrollLeft / step));
      pageCountRef.current = pages;
      activeRef.current = current;
      setPageCount(pages);
      setActive(current);
    };
    update();
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      track.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  // With "reduce motion" on, slides still change but jump instead of gliding.
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return undefined;
    reducedMotionRef.current = mq.matches;
    const onChange = (e) => { reducedMotionRef.current = e.matches; };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Autoplay. `tick` re-arms the timer even if the browser swallowed a
  // scroll, so the carousel can never get stuck.
  const playing = !paused && pageCount > 1;
  useEffect(() => {
    if (!playing) return undefined;
    const id = window.setTimeout(() => {
      next();
      setTick((t) => t + 1);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [playing, active, tick, next]);

  useEffect(() => () => {
    window.clearTimeout(resumeTimer.current);
    window.clearTimeout(snapTimer.current);
  }, []);

  const pause = () => {
    window.clearTimeout(resumeTimer.current);
    setPaused(true);
  };
  const resume = () => setPaused(false);
  // Touch screens have no "mouse leave", so resume a few seconds after a swipe.
  const pauseBriefly = () => {
    pause();
    resumeTimer.current = window.setTimeout(resume, 5000);
  };
  // Only a real mouse hover pauses (phones fire fake mouse events on tap).
  const onPointerEnter = (e) => { if (e.pointerType === 'mouse') pause(); };
  const onPointerLeave = (e) => { if (e.pointerType === 'mouse') resume(); };
  // Only keyboard focus pauses (a tapped dot can keep focus on Android).
  const onFocus = (e) => { if (e.target.matches?.(':focus-visible')) pause(); };

  return (
    <Box sx={{ width: '100%', textAlign: 'left', marginTop: '50px' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 2, mb: 3 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Divider orientation="vertical" sx={{ height: { xs: 40, md: 58 }, backgroundColor: GREEN, width: '5px' }} />
            <Typography variant="h4" sx={{ fontFamily: 'Teachers', fontWeight: 700, color: 'rgba(61, 61, 61, 1)' }}>
              Blog Post
            </Typography>
          </Box>
          <Typography sx={{ fontFamily: 'Teachers', color: BODY, fontSize: { xs: '15px', md: '17px' }, mt: 1.5 }}>
            Legal news and insights from Ekib Ekure Law.
          </Typography>
        </Box>
        <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 1.5, flexShrink: 0 }}>
          <IconButton aria-label="Previous posts" onClick={prev} sx={arrowSx}>
            <ChevronLeftRoundedIcon />
          </IconButton>
          <IconButton aria-label="Next posts" onClick={next} sx={arrowSx}>
            <ChevronRightRoundedIcon />
          </IconButton>
        </Box>
      </Box>

      <Box
        component="section"
        aria-roledescription="carousel"
        aria-label="Blog posts"
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        onFocus={onFocus}
        onBlur={resume}
        onTouchStart={pauseBriefly}
      >
        <Box
          ref={trackRef}
          sx={{
            display: 'flex',
            gap: `${GAP}px`,
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            px: 0.5,
            pt: 1,
            pb: 3,
            mx: -0.5,
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {blogPosts.map((post, i) => (
            <Box
              key={post.route}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${blogPosts.length}`}
              sx={{
                flex: '0 0 auto',
                width: { xs: '85%', sm: `calc((100% - ${GAP}px) / 2)`, md: `calc((100% - ${GAP * 2}px) / 3)` },
                scrollSnapAlign: 'start',
              }}
            >
              <BlogPostCard {...post} />
            </Box>
          ))}
        </Box>

        {/* Progress dots: the active one fills up until the next slide */}
        {pageCount > 1 && (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1, mt: 0.5 }}>
            {Array.from({ length: pageCount }).map((_, i) => {
              const isActive = i === Math.min(active, pageCount - 1);
              return (
                <Box
                  key={i}
                  component="button"
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => goTo(i)}
                  sx={{
                    position: 'relative',
                    overflow: 'hidden',
                    border: 0,
                    p: 0,
                    cursor: 'pointer',
                    height: 8,
                    width: isActive ? 36 : 8,
                    borderRadius: '999px',
                    backgroundColor: isActive ? 'rgba(68, 127, 109, 0.25)' : 'rgba(0, 0, 0, 0.18)',
                    transition: 'width 0.3s ease, background-color 0.3s ease',
                    '&:hover': { backgroundColor: isActive ? 'rgba(68, 127, 109, 0.35)' : 'rgba(0, 0, 0, 0.35)' },
                    '&:focus-visible': { outline: `2px solid ${GREEN}`, outlineOffset: '2px' },
                  }}
                >
                  {isActive && (
                    <Box
                      key={`${active}-${tick}-${playing}`}
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        backgroundColor: GREEN,
                        borderRadius: 'inherit',
                        transformOrigin: 'left',
                        transform: playing ? 'scaleX(0)' : 'scaleX(1)',
                        animation: playing ? `blogDotFill ${AUTOPLAY_MS}ms linear forwards` : 'none',
                        '@keyframes blogDotFill': { from: { transform: 'scaleX(0)' }, to: { transform: 'scaleX(1)' } },
                      }}
                    />
                  )}
                </Box>
              );
            })}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default BlogSection;
