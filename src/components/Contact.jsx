import React from 'react'
import { Box, TextField, Button, Paper, Typography, Snackbar, Alert } from '@mui/material'
import { motion } from 'framer-motion'
import EmailIcon from '@mui/icons-material/Email'
import PhoneIcon from '@mui/icons-material/Phone'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import emailjs from 'emailjs-com'

export default function Contact() {
  const [sending, setSending] = React.useState(false)
  const [snack, setSnack] = React.useState({ open: false, severity: 'success', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSending(true)

    emailjs.sendForm(
      'your_service_id',     // 🔹 replace with your EmailJS Service ID
      'your_template_id',    // 🔹 replace with your Template ID
      e.target,
      'your_public_key'      // 🔹 replace with your Public Key
    )
    .then(() => {
      setSnack({ open: true, severity: 'success', message: 'Message sent — thanks!' })
      e.target.reset()
    })
    .catch(() => {
      setSnack({ open: true, severity: 'error', message: 'Failed to send message. Try again later.' })
    })
    .finally(() => setSending(false))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <Paper
        sx={{
          p: { xs: 2, sm: 4 },
          borderRadius: 3,
          background: 'linear-gradient(135deg, #e3f2fd 0%, #ffffff 100%)',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
          maxWidth:800,
          width: '100%',
          mx: 'auto',
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{
            color: '#0d47a1',
            fontWeight: 700,
            textAlign: 'center',
            mb: 3,
            fontSize: { xs: '1.8rem', sm: '2.5rem' }
          }}
        >
          Get in Touch
        </Typography>

        {/* Contact Info */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'center',
            alignItems: { xs: 'flex-start', sm: 'center' },
            gap: 2,
            mb: 4,
            textAlign: { xs: 'left', sm: 'center' },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', color: '#1976d2' }}>
            <LocationOnIcon sx={{ mr: 1 }} />
            <Typography>Hyderabad, India</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', color: '#1976d2' }}>
            <PhoneIcon sx={{ mr: 1 }} />
            <Typography>+91 86888 13480</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', color: '#1976d2' }}>
            <EmailIcon sx={{ mr: 1 }} />
            <Typography>venagantiyashwanth@gmail.com</Typography>
          </Box>
        </Box>

        {/* Contact Form */}
        <Box
          component="form"
          sx={{ display: 'grid', gap: 3 }}
          onSubmit={handleSubmit}
        >
          <TextField
            name="name"
            label="Your Name"
            variant="outlined"
            fullWidth
            required
            InputProps={{
              sx: { borderRadius: 2, backgroundColor: 'white' },
            }}
          />

          <TextField
            name="email"
            label="Your Email"
            type="email"
            variant="outlined"
            fullWidth
            required
            InputProps={{
              sx: { borderRadius: 2, backgroundColor: 'white' },
            }}
          />

          <TextField
            name="message"
            label="Your Message"
            multiline
            rows={5}
            variant="outlined"
            fullWidth
            required
            InputProps={{
              sx: { borderRadius: 2, backgroundColor: 'white' },
            }}
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={sending}
            sx={{
              py: 1.5,
              fontSize: '1.1rem',
              borderRadius: 2,
              textTransform: 'none',
              width: '100%',
              '&:hover': { backgroundColor: '#1565c0' },
            }}
          >
            {sending ? 'Sending...' : 'Send Message'}
          </Button>
        </Box>
      </Paper>

      {/* Snackbar Notification */}
      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnack((s) => ({ ...s, open: false }))}
          severity={snack.severity}
          sx={{ width: '100%', borderRadius: 2 }}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </motion.div>
  )
}
