import React from 'react'
import { Typography, Paper, Box } from '@mui/material'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <Paper
        elevation={3}
        sx={{
          p: { xs: 3, md: 5 },
          mt: { xs: 3, md: 0 },
          borderRadius: '20px',
          background: 'linear-gradient(180deg, #f5f7fa, #ffffff)',
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{
            fontWeight: 700,
            textAlign: { xs: 'center', md: 'left' },
            mb: 3,
          }}
        >
          About Me
        </Typography>

        <Box sx={{ maxWidth: 900, mx: 'auto' }}>
          <Typography paragraph sx={{ fontSize: '1.05rem', lineHeight: 1.7 }}>
            Hi, I’m <b>Yashwanth Venaganti</b>, a passionate <b>Java Full Stack Developer</b> with hands-on
            experience in <b>React, Material-UI (MUI), Java, Spring Boot, MySQL</b>, and <b>AWS Cloud</b>.
            I enjoy building responsive, scalable, and user-friendly applications that blend strong
            functionality with clean design.
          </Typography>

          <Typography paragraph sx={{ fontSize: '1.05rem', lineHeight: 1.7 }}>
            Over the past year, I’ve worked on projects involving API integration, cloud deployment,
            and reusable UI components. My focus is on delivering <b>accessible, performant, and modern
            front-end experiences</b> while also writing <b>clean, maintainable backend code</b>.
          </Typography>

          <Typography paragraph sx={{ fontSize: '1.05rem', lineHeight: 1.7 }}>
            I thrive in fast-paced, agile environments and love collaborating with teams to turn ideas
            into production-ready features. When I’m not coding, I explore new design trends and work
            on improving my problem-solving skills on platforms like <b>LeetCode and HackerRank</b>.
          </Typography>
        </Box>
      </Paper>
    </motion.div>
  )
}
