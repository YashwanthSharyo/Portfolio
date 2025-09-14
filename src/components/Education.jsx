import React from 'react'
import { Box, Paper, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import SchoolIcon from '@mui/icons-material/School'

const education = [
  {
    degree: 'Bachelor of Technology - BTech, Computer Science',
    school: 'Gokaraju Rangaraju Institute of Engineering and Technology',
    year: 'August 2019 - July 2023',
  },
  {
    degree: 'Pre-university course, Mathematics, Physics, and Chemistry',
    school: 'Sri Chaitanya Junior College, Hydernagar',
    year: 'June 2017 - May 2019',
  },
  {
    degree: 'SSC',
    school: 'Montessori English Medium School',
    year: 'June 2016 - April 2017',
  },
]

export default function Education() {
  return (
    <Box sx={{ py: 5 }}>
      <Typography
        variant="h4"
        sx={{ mb: 4, fontWeight: 700, textAlign: 'center' }}
      >
        Education
      </Typography>

      <Box sx={{ display: 'grid', gap: 3, maxWidth: 800, mx: 'auto' }}>
        {education.map((e, i) => (
          <motion.div
            key={e.degree}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.6, ease: 'easeOut' }}
            whileHover={{ scale: 1.05, boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2)' }}
          >
            <Paper
              elevation={4}
              sx={{
                p: 3,
                borderRadius: 3,
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                background: 'linear-gradient(135deg, #e3f2fd, #ffffff)',
              }}
            >
              <SchoolIcon sx={{ fontSize: 40, color: '#1976d2' }} />
              <Box>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 600, color: '#0d47a1' }}
                >
                  {e.degree}
                </Typography>
                <Typography variant="subtitle1" sx={{ color: '#333' }}>
                  {e.school}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {e.year}
                </Typography>
              </Box>
            </Paper>
          </motion.div>
        ))}
      </Box>
    </Box>
  )
}