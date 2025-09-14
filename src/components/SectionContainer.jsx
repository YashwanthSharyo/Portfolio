import React from 'react'
import { Box, Typography, Divider } from '@mui/material'
import { motion } from 'framer-motion'

export default function SectionContainer({ id, title, children }) {
  return (
    <Box id={id} component={motion.section} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} sx={{ py: 6 }}>
      <Typography variant="h4" gutterBottom>{title}</Typography>
      <Divider sx={{ mb: 3 }} />
      {children}
    </Box>
  )
}
