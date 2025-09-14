import React from "react";
import { Box, Grid, Card, CardMedia, Typography, Button } from "@mui/material";
import { motion } from "framer-motion";

// ✅ Import the image from src/assets
import gvccImg from "../assets/gvcc.png";
import cockpit from "../assets/cockpit.png";

const projects = [
  {
    title: "Company Website | Material UI, React, API Integration",
    img: gvccImg, // use imported image
    desc: "Developed responsive web applications using React.js and Material-UI (MUI) with cross-browser and multi-device compatibility for modern UI/UX. Built and styled 10+ reusable UI components (forms, navigation, dashboards, modals) to improve consistency, scalability, and user experience. Implemented state management (Redux/Context API) and React Router to enable smooth navigation, efficient data handling, and performance optimization.",
    link: "https://gvcc.in/",
  },
  {
    title: "TheStudentCockpit.in | React MUI, AWS, Material UI",
    img: cockpit,
    desc: "Developed responsive web applications using React.js and Material-UI (MUI), delivering a smooth and consistent user experience across devices and browsers. Deployed applications on AWS Cloud (EC2, S3, Lambda, or similar), ensuring high availability, scalability, and secure access management. Implemented user-centric features including authentication/authorization, dynamic content rendering, and interactive UI components, improving engagement and usability.",
    link: "https://thestudentcockpit.in",
  },
  {
    title: "CRUD Application | SpringBoot, React JS, AWS",
    img: "https://picsum.photos/600/400?random=3",
    desc: "Developed a full-stack CRUD application for managing books, implementing Create, Read, Update, and Delete operations using Spring Boot and MySQL. Designed and exposed RESTful APIs with Spring Boot and integrated them into a React.js frontend for dynamic content rendering and seamless user interaction. Deployed the application on AWS Cloud (EC2, RDS, S3) ensuring scalability, high availability, and secure access management.",
    link: "https://your-crud-app-link.com",
  },
  {
    title: "Comanager | Under Development",
    img: "https://picsum.photos/600/400?random=4",
    desc: "Currently building Comanager, a project management and collaboration tool under development. Features will include task assignment, team collaboration, and cloud deployment. The project is being designed with scalability, real-time updates, and modern UI/UX best practices in mind.",
    link: "#",
  },
];

export default function Projects() {
  return (
    <Box sx={{ py: 4, px: { xs: 2, md: 6 }, bgcolor: "#f9f9f9" }}>
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{ fontWeight: "bold", mb: 4 }}
      >
        My Projects
      </Typography>
      <Grid container spacing={4} justifyContent="center">
        {projects.map((p, i) => (
          <Grid item xs={12} sm={6} md={5} key={i}>
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: (i % 3) * 0.2,
                duration: 0.6,
                ease: "easeOut",
              }}
            >
              <Card
                sx={{
                  height: 450,
                  borderRadius: 4,
                  overflow: "hidden",
                  position: "relative",
                  cursor: "pointer",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                  "&:hover .overlay": { opacity: 1 },
                  "&:hover .image": { transform: "scale(1.05)" },
                }}
              >
                <CardMedia
                  className="image"
                  component="img"
                  image={p.img}
                  alt={p.title}
                  sx={{
                    width: "100%",
                    height: 250, // give space for the image
                    objectFit: "contain", // ✅ shows full image without cropping
                    transition: "transform .3s ease",
                    bgcolor: "#fff", // optional: white background behind PNGs
                  }}
                />

                <Box
                  className="overlay"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    bgcolor: "rgba(0,0,0,0.65)",
                    color: "#fff",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-start",
                    opacity: 0,
                    transition: "opacity .3s ease",
                    p: 4,
                    overflowY: "auto",
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ fontSize: "1.4rem", fontWeight: 600, mb: 2 }}
                  >
                    {p.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ mb: 3, fontSize: "1rem", lineHeight: 1.6 }}
                  >
                    {p.desc}
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-start",
                      mt: "auto",
                    }}
                  >
                    <Button
                      size="medium"
                      variant="contained"
                      sx={{ mr: 1, bgcolor: "#1976d2" }}
                      component="a"
                      href={i < 2 ? p.link : undefined} // ✅ only set link for first 2 projects
                      target={i < 2 ? "_blank" : undefined}
                      rel={i < 2 ? "noopener noreferrer" : undefined}
                      disabled={i >= 2} // ✅ disable for 3rd & 4th
                    >
                      View
                    </Button>
                  </Box>
                </Box>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
