import React from 'react'
import { Box, Typography, Paper } from '@mui/material'
import { motion } from 'framer-motion'
import WorkIcon from '@mui/icons-material/Work'

const data = [
  {
    role: 'Software Developer',
    company: 'GVCC Solutions Private Limited',
    period: 'June 2025 - Present (4 months)',
    location: 'Bengaluru South, Karnataka, India',
    desc: [
      'Developing robust web applications using Java, Spring Boot, and RESTful APIs, focusing on user-centric solutions.'
    ]
  },
  {
    role: 'Software Developer Intern',
    company: 'GVCC Solutions Private Limited',
    period: 'December 2024 - June 2025 (7 months)',
    location: 'Bengaluru, Karnataka, India',
    desc: [
      'Created user-friendly interfaces using HTML, CSS, and JavaScript.',
      'Worked with MySQL databases and wrote SQL queries.',
      'Assisted in building web applications with Java, Spring Boot.',
      'Managed code using Git and GitHub.',
      'Deployed applications on Tomcat Server for web hosting.',
      'Used Eclipse IDE and VS Code for coding and debugging.',
      'Developed and documented REST APIs with Swagger and tested them using Postman.'
    ]
  },
  {
    role: 'Java Full Stack Trainee',
    company: 'LevelUp',
    period: 'June 2024 - December 2024 (7 months)',
    location: 'Hyderabad, Telangana, India',
    desc: [
      'Created user-friendly interfaces using HTML, CSS, and JavaScript.',
      'Worked with MySQL databases and wrote SQL queries.',
      'Assisted in building web applications with Java, Spring Boot.',
      'Managed code using Git and GitHub.',
      'Deployed applications on Tomcat Server for web hosting.',
      'Used Eclipse IDE and VS Code for coding and debugging.',
      'Developed and documented REST APIs with Swagger and tested them using Postman.'
    ]
  }
]

export default function Experience() {
  return (
    <Box sx={{ py: 5, bgcolor: '#f5f5f5' }}>
      <Typography
        variant="h4"
        sx={{ mb: 4, fontWeight: 700, textAlign: 'center', color: '#0d47a1' }}
      >
        Experience
      </Typography>

      <Box sx={{ display: 'grid', gap: 3, maxWidth: 800, mx: 'auto' }}>
        {data.map((d, i) => (
          <motion.div
            key={d.role}
            initial={{ x: -40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.6, ease: 'easeOut' }}
            whileHover={{ scale: 1.02, boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)' }}
          >
            <Paper
              elevation={3}
              sx={{
                p: 3,
                borderRadius: 3,
                background: 'linear-gradient(135deg, #e8f5e9, #ffffff)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                <WorkIcon sx={{ fontSize: 40, color: '#388e3c' }} />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, color: '#1b5e20' }}>
                    {d.role}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ color: '#333' }}>
                    {d.company}
                  </Typography>
                </Box>
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {d.period} • {d.location}
              </Typography>
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                {d.desc.map((item, idx) => (
                  <li key={idx}>
                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                      {item}
                    </Typography>
                  </li>
                ))}
              </ul>
            </Paper>
          </motion.div>
        ))}
      </Box>
    </Box>
  )
}