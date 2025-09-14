import React from 'react'
import { Container, Box, IconButton, Tooltip } from '@mui/material'
import { motion } from 'framer-motion'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'

import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Education from './components/Education'
import SectionContainer from './components/SectionContainer'
import Projects from './components/Projects'
import Contact from './components/Contact'

// Animation variants
const fadeIn = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }
const slideInLeft = { hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } }
const slideInRight = { hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } }
const scaleUp = { hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } } }

export default function App() {
  const whatsappNumber = '+918688813480' // your WhatsApp number
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=Hello!%20I%20saw%20your%20portfolio%20and%20want%20to%20chat.`

  return (
    <Box>
      <Header />
      <Hero />

      <Container maxWidth="md">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
          <SectionContainer id="about" title="About"><About /></SectionContainer>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInLeft}>
          <SectionContainer id="skills" title="Skills"><Skills /></SectionContainer>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInRight}>
          <SectionContainer id="projects" title="Projects"><Projects /></SectionContainer>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleUp}>
          <SectionContainer id="experience" title="Experience"><Experience /></SectionContainer>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
          <SectionContainer id="education" title="Education"><Education /></SectionContainer>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInLeft}>
          <SectionContainer id="contact" title="Contact"><Contact /></SectionContainer>
        </motion.div>
      </Container>

      <Box sx={{ height: 80 }} />
      

      {/* WhatsApp Floating Icon */}
      <Tooltip title="Chat on WhatsApp" arrow>
        <IconButton
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            backgroundColor: '#25D366',
            color: 'white',
            '&:hover': { backgroundColor: '#1DA851' },
            boxShadow: 3,
          }}
          component="a"
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon fontSize="large" />
        </IconButton>
      </Tooltip>
    </Box>
  )
}
