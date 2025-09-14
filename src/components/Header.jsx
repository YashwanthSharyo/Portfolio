import React, { useEffect, useState } from 'react'
import { AppBar, Toolbar, Typography, IconButton, Button, Drawer, List, ListItemButton, ListItemText, Box, useTheme, useMediaQuery } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { motion } from 'framer-motion'

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' }
]

export default function Header() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('about') // Track active section

  const scrollTo = (id) => {
    setOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  // Handle scroll to determine active section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      navItems.forEach((item) => {
        const section = document.getElementById(item.id)
        if (section) {
          const offsetTop = section.offsetTop
          const offsetHeight = section.offsetHeight
          if (scrollPosition >= offsetTop - 100 && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(item.id)
          }
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AppBar position="sticky" color="transparent" elevation={0} sx={{ backdropFilter: 'blur(6px)' }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.5 }}>
          <Typography variant="h6" component="div" sx={{ cursor: 'pointer' }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Yashwanth Venaganti</Typography>
        </motion.div>

        {isMobile ? (
          <>
            <IconButton edge="end" color="inherit" onClick={() => setOpen(true)}>
              <MenuIcon />
            </IconButton>
            <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
              <Box sx={{ width: 240 }} role="presentation" onClick={() => setOpen(false)}>
                <List>
                  {navItems.map((n) => (
                    <ListItemButton
                      key={n.id}
                      onClick={() => scrollTo(n.id)}
                      sx={{
                        backgroundColor: activeSection === n.id ? '#e0f7fa' : 'transparent',
                        '&:hover': { backgroundColor: '#b2ebf2' },
                      }}
                    >
                      <ListItemText primary={n.label} />
                    </ListItemButton>
                  ))}
                </List>
              </Box>
            </Drawer>
          </>
        ) : (
          <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.5 }}>
            {navItems.map((n) => (
              <Button
                key={n.id}
                color="inherit"
                onClick={() => scrollTo(n.id)}
                sx={{
                  mx: 1,
                  textTransform: 'none',
                  backgroundColor: activeSection === n.id ? '#e0f7fa' : 'transparent',
                  '&:hover': { backgroundColor: '#b2ebf2' },
                }}
              >
                {n.label}
              </Button>
            ))}
          </motion.div>
        )}
      </Toolbar>
    </AppBar>
  )
}