import React from 'react'
import { Box, Typography, Button } from '@mui/material'
import { motion } from 'framer-motion'

export default function Hero() {
  // Array of random images
  const images = [
    'https://via.placeholder.com/300x400.png?text=Cartoon+1',
    'https://via.placeholder.com/300x400.png?text=Cartoon+2',
    'https://via.placeholder.com/300x400.png?text=Cartoon+3',
    'https://via.placeholder.com/300x400.png?text=Cartoon+4',
  ]

  // Pick a random image on each render
  const randomImage = images[Math.floor(Math.random() * images.length)]

  return (
    <Box
      sx={{
        position: 'relative',
        height: '100vh',
        overflow: 'hidden',
      }}
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
        }}
      >
        <source src="/src/assets/bg.mp4" type="video/mp4" />
      </video>

      {/* Overlay Gradient */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.7), rgba(0,0,0,0.3))',
          zIndex: 1,
        }}
      />

      {/* Hero Content */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 2,
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: { xs: 1, md: 8 },
          textAlign: { xs: 'center', md: 'left' },
          mt: { xs: 10, md: 0 },
          mb: { xs: 3, md: 0 },
        }}
      >
        {/* Text Content */}
        <Box sx={{ color: '#fff', maxWidth: 600 }}>
          <motion.div
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <Typography
              variant="h2"
              component="h1"
              sx={{ fontWeight: 800, fontSize: { xs: '2.2rem', md: '3.5rem' }, lineHeight: 1.2 }}
            >
              Hi, I’m <span style={{ color: '#00bcd4' }}>Yashwanth Venaganti</span>
            </Typography>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <Typography
              variant="h6"
              sx={{ mt: 2, mb: 3, color: 'rgba(255,255,255,0.85)', fontWeight: 400 }}
            >
              Java Full Stack Developer | React • Material-UI • Spring Boot • AWS
            </Typography>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.9 }}>
            <Typography sx={{ mb: 4, color: 'rgba(255,255,255,0.85)', maxWidth: 600 }}>
              With 9 months of experience in building scalable web applications using 
              React, Material-UI, Java, Spring Boot, and AWS Cloud, I design and develop 
              responsive, production-ready solutions with clean and maintainable code.
            </Typography>
          </motion.div>

          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.9, duration: 0.6 }}>
            <Button
              variant="contained"
              size="large"
              sx={{ mr: 2, px: 4, py: 1.5, fontWeight: 600, borderRadius: '30px', background: 'linear-gradient(90deg, #00bcd4, #2196f3)' }}
              onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
            >
              View Projects
            </Button>

            <Button
              variant="outlined"
              size="large"
              sx={{ px: 4, py: 1.5, fontWeight: 600, borderRadius: '30px', color: '#fff', borderColor: '#fff', '&:hover': { borderColor: '#00bcd4', color: '#00bcd4' } }}
              href="#contact"
            >
              Contact Me
            </Button>
          </motion.div>
        </Box>

        {/* Right Side Random Image */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.7, ease: 'easeOut' }}
          style={{ position: 'relative', zIndex: 2, display: 'none', md: 'block' }}
        >
          <img
            src={randomImage}
            alt="Hero illustration"
            style={{ width: 300, height: 400, objectFit: 'contain', borderRadius: 20, boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)' }}
          />
        </motion.div>
      </Box>
    </Box>
  )
}
