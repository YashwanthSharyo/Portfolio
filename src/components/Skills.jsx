import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

const skills = [
  {
    name: 'React',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    name: 'JavaScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  },
  {
    name: 'HTML',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  },
  {
    name: 'CSS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  },
  {
    name: 'Material-UI',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg',
  },
  {
    name: 'Java',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
  },
  {
    name: 'Spring Boot',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',
  },
  {
    name: 'SQL',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  },
  {
    name: 'MySQL',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  },
   {
    name: 'AWS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg',
  },
  {
    name: 'Git',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  },
  {
    name: 'GitHub',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
  },
  {
    name: 'VS Code',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
  },
  {
    name: 'Eclipse',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/eclipse/eclipse-original.svg',
  },
  
  // Placeholder random images if you want to swap in non-skill-specific ones (e.g., for testing or customization)
  // { name: 'Random Skill 1', icon: 'https://picsum.photos/50/50?random=1' },
  // { name: 'Random Skill 2', icon: 'https://picsum.photos/50/50?random=2' },
  // { name: 'Random Skill 3', icon: 'https://picsum.photos/50/50?random=3' },
];

export default function Skills() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 3,
        justifyContent: 'center',
        padding: 4,
        backgroundColor: '#f5f5f5',
        borderRadius: 2,
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      }}
    >
      {skills.map((skill, i) => (
        <motion.div
          key={skill.name}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: i * 0.1, type: 'spring', stiffness: 120 }}
          whileHover={{ scale: 1.15, rotate: 3, boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2)' }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: 2,
            backgroundColor: 'white',
            borderRadius: 2,
            cursor: 'pointer',
            width: 100,
          }}
        >
          <img
            src={skill.icon}
            alt={skill.name}
            style={{ width: 50, height: 50, marginBottom: 8 }}
          />
          <Typography variant="body1" sx={{ fontWeight: 'bold', textAlign: 'center' }}>
            {skill.name}
          </Typography>
        </motion.div>
      ))}
    </Box>
  );
}