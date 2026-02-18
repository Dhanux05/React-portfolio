import React, { useEffect, useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import emailjs from "@emailjs/browser";

export default function App() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [contactStatus, setContactStatus] = useState({
    type: "",
    text: "",
  });
  const [isSending, setIsSending] = useState(false);

  const EMAILJS_SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
  const EMAILJS_TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
  const EMAILJS_PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

  useEffect(() => {
    const handleScroll = () => setScrollPosition(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleContactChange = (field) => (event) => {
    setContactForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleContactSubmit = async (event) => {
    event.preventDefault();

    const trimmedName = contactForm.name.trim();
    const trimmedEmail = contactForm.email.trim();
    const trimmedMessage = contactForm.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setContactStatus({
        type: "error",
        text: "Please fill in your name, email, and message.",
      });
      return;
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setContactStatus({
        type: "error",
        text: "Email service is not configured yet.",
      });
      return;
    }

    setIsSending(true);
    setContactStatus({ type: "", text: "" });

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: trimmedName,
          email: trimmedEmail,
          reply_to: trimmedEmail,
          from_name: trimmedName,
          from_email: trimmedEmail,
          message: trimmedMessage,
          to_name: "Dhanush Kumar R",
          to_email: "dhanushkumar.r0000@gmail.com",
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      );

      setContactStatus({
        type: "success",
        text: "Message sent successfully.",
      });
      setContactForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      const detailedError =
        error?.text || error?.message || "Failed to send message. Please try again.";
      setContactStatus({
        type: "error",
        text: detailedError,
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh" }}>
      
      {/* ================= HEADER ================= */}
     <Box
  sx={{
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 9999, 
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    px: 5,
    py: 2.5,
    background: scrollPosition > 50
      ? "rgba(12, 12, 12, 0.85)"
      : "rgba(12, 12, 12, 0.4)",
    backdropFilter: "blur(25px) saturate(180%)",
    borderBottom: "1px solid rgba(0, 230, 118, 0.15)",
    transition: "all 0.4s ease",
  }}
>
       <Typography
  variant="h5"
  sx={{
    fontWeight: 700,
    letterSpacing: 1,
    background: "linear-gradient(90deg, #00e676, #00bcd4, #00e676)",
    backgroundSize: "200% auto",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    animation: "shine 3s linear infinite",
    "@keyframes shine": {
      "0%": { backgroundPosition: "0% center" },
      "100%": { backgroundPosition: "200% center" },
    },
  }}
>
  Dhanush Kumar R
</Typography>
        <Box sx={{ display: "flex", gap: 4 }}>
          {["HOME", "ABOUT", "EXPERIENCE", "SKILLS", "PROJECTS"].map((item) => (
            <Typography
              key={item}
              onClick={() =>
                document
                  .getElementById(item.toLowerCase())
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              sx={{
                color: "#ffffff",
                cursor: "pointer",
                fontWeight: 500,
                position: "relative",
                transition: "0.3s",
                "&:hover": { color: "#00e676" },
                "&::after": {
                  content: '""',
                  position: "absolute",
                  left: 0,
                  bottom: -4,
                  width: "0%",
                  height: "2px",
                  backgroundColor: "#00e676",
                  transition: "0.3s",
                },
                "&:hover::after": { width: "100%" },
              }}
            >
              {item}
            </Typography>
          ))}
        </Box>
      </Box>

      {/* ================= HERO SECTION ================= */}
      <Box
      id="home"
        sx={{
          background: "linear-gradient(135deg, #0f0f0f, #1c1c1c)",
          color: "#ffffff",
          paddingTop: "120px",
          textAlign: "center",
          py: 14,
          px: 3,
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontWeight: 800,
            mb: 2,
           background: "linear-gradient(90deg, #00e676, #00bcd4, #00e676)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
             animation: "shine 3s linear infinite"
          }}
        >
          Chaos....Stuff I do to amount to entropy.
        </Typography>

        <Typography variant="h5" sx={{ color: "#cccccc", mb: 3 }}>
          Frontend Developer & UI Enthusiast
        </Typography>

        <Typography
          sx={{
            maxWidth: 700,
            mx: "auto",
            mb: 5,
            color: "#aaaaaa",
            lineHeight: 1.8,
          }}
        >
          I build modern, responsive and high-performance web applications
          using React and Material UI, focusing on clean architecture,
          performance, and beautiful user experience.
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center", gap: 3 }}>
          <Button
            variant="contained"
            size="large"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            sx={{
              borderRadius: 3,
              px: 4,
              background: "linear-gradient(90deg, #00e676, #00bcd4)",
              fontWeight: 600,
              boxShadow: "0 0 15px rgba(0, 230, 118, 0.4)",
              "&:hover": {
                boxShadow: "0 0 25px rgba(0, 230, 118, 0.8)",
              },
            }}
          >
            Hire Me
          </Button>

          <Button
            component="a"
            href="/Dhanush-resume.pdf"
            download="Dhanush-resume.pdf"
            variant="outlined"
            size="large"
            sx={{
              borderRadius: 3,
              px: 4,
              color: "#ffffff",
              borderColor: "#00e676",
              fontWeight: 600,
              "&:hover": {
                backgroundColor: "rgba(0, 230, 118, 0.1)",
                borderColor: "#00e676",
              },
            }}
          >
            Download Resume
          </Button>
        </Box>
        {/* ================= SOCIAL ICONS ================= */}
<Box
  sx={{
    mt: 5,
    display: "flex",
    justifyContent: "center",
    gap: 4,
  }}
>
  {/* LinkedIn */}
  <Box
    component="a"
    href="https://www.linkedin.com/in/dhanush-kumar-r-a92564259/"
    target="_blank"
    rel="noopener noreferrer"
    sx={{
      color: "#00e676",
      fontSize: 35,
      transition: "0.3s",
      "&:hover": {
        transform: "translateY(-5px)",
        color: "#00bcd4",
        textShadow: "0 0 15px rgba(0, 230, 118, 0.8)",
      },
    }}
  >
    <LinkedInIcon fontSize="inherit" />
  </Box>

  {/* GitHub */}
  <Box
    component="a"
    href="https://github.com/Dhanux05"
    target="_blank"
    rel="noopener noreferrer"
    sx={{
      color: "#00e676",
      fontSize: 35,
      transition: "0.3s",
      "&:hover": {
        transform: "translateY(-5px)",
        color: "#ffffff",
        textShadow: "0 0 15px rgba(0, 188, 212, 0.8)",
      },
    }}
  >
    <GitHubIcon fontSize="inherit" />
  </Box>
</Box>
      </Box>

      {/* ================= ABOUT SECTION ================= */}
      <Box
      id="about"
        sx={{
          background: "linear-gradient(135deg, #060606, #0c0c0c)",
          color: "#ffffff",
          px: { xs: 3, md: 8 },
          py: 12,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 8,
          }}
        >
          {/* LEFT CONTENT */}
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                mb: 4,
               background: "linear-gradient(90deg, #00e676, #00bcd4, #00e676)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
             animation: "shine 3s linear infinite"
              }}
            >
              About Me
            </Typography>

            <Typography sx={{ lineHeight: 2, color: "#cccccc", mb: 3 }}>
              I am a passionate frontend developer specializing in React and
              Material UI. I focus on building clean, scalable, and
              high-performance web applications with modern UI principles.
            </Typography>

            <Typography sx={{ lineHeight: 2, color: "#aaaaaa" }}>
              My goal is to bridge creativity with functionality — creating
              digital experiences that are not only visually stunning but also
              intuitive and efficient.
            </Typography>
          </Box>

          {/* RIGHT CARDS */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            {/* Education Card */}
            <Box
              sx={{
                p: 4,
                borderRadius: 4,
                background: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.1)",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: "0 10px 25px rgba(0, 230, 118, 0.2)",
                },
              }}
            >
              <Typography sx={{ color: "#00e676", mb: 1, fontWeight: 600 }}>
                EDUCATION
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                B.E Information Science
              </Typography>

              <Typography sx={{ color: "#cccccc", mt: 1 }}>
                APS College of Engineering
              </Typography>
            </Box>

            {/* Philosophy Card */}
            <Box
              sx={{
                p: 4,
                borderRadius: 4,
                background: "linear-gradient(135deg, #00e67620, #00bcd420)",
                border: "1px solid rgba(0, 230, 118, 0.3)",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: "0 10px 25px rgba(0, 188, 212, 0.2)",
                },
              }}
            >
              <Typography sx={{ color: "#00bcd4", mb: 2, fontWeight: 600 }}>
                PHILOSOPHY
              </Typography>

              <Typography
                sx={{
                  fontStyle: "italic",
                  fontSize: "1.1rem",
                  lineHeight: 1.8,
                }}
              >
                "Finding structure in chaos and turning ideas into meaningful
                digital experiences."
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
      {/* ================= EXPERIENCE SECTION ================= */}
<Box
  id="experience"
  sx={{
    background: "linear-gradient(135deg, #080808, #111111)",
    color: "#ffffff",
    px: { xs: 3, md: 8 },
    py: 12,
  }}
>
  <Typography
    variant="h3"
    sx={{
      textAlign: "center",
      fontWeight: 700,
      mb: 8,
      background: "linear-gradient(90deg, #00e676, #00bcd4, #00e676)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
             animation: "shine 3s linear infinite"
    }}
  >
    Experience
  </Typography>

  <Box
    sx={{
      display: "grid",
      gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
      gap: 5,
    }}
  >
    {/* ================= IBM INTERNSHIP ================= */}
    <Box
      sx={{
        p: 4,
        borderRadius: 4,
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(255,255,255,0.1)",
        transition: "0.4s",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 15px 35px rgba(0, 230, 118, 0.2)",
        },
      }}
    >
      <Typography sx={{ color: "#00e676", fontWeight: 600, mb: 1 }}>
        Nov 2023
      </Typography>

      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        IBM SkillsBuild CSRBOX – Data Analytics Micro Internship
      </Typography>

      <Typography sx={{ color: "#cccccc", lineHeight: 1.8 }}>
        • Analyzed large datasets to derive actionable insights.
        <br />
        • Created interactive dashboards using Excel and Power BI.
        <br />
        • Applied data mining and statistical modeling to solve business
        challenges.
      </Typography>
    </Box>

    {/* ================= MERN PROGRAM ================= */}
    <Box
      sx={{
        p: 4,
        borderRadius: 4,
        background: "linear-gradient(135deg, #00e67615, #00bcd415)",
        border: "1px solid rgba(0, 230, 118, 0.3)",
        transition: "0.4s",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 15px 35px rgba(0, 188, 212, 0.2)",
        },
      }}
    >
      <Typography sx={{ color: "#00bcd4", fontWeight: 600, mb: 1 }}>
        Sep 2024
      </Typography>

      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        Next Gen Employability Program – MERN Stack Web Application Development
      </Typography>

      <Typography sx={{ color: "#cccccc", lineHeight: 1.8 }}>
        • Built scalable full-stack applications using MongoDB, Express.js,
        React.js, and Node.js.
        <br />
        • Developed modern web applications with clean architecture.
        <br />
        • Strengthened problem-solving and debugging skills.
      </Typography>
    </Box>
  </Box>
</Box>
{/* ================= SKILLS SECTION ================= */}
<Box
  id="skills"
  sx={{
    position: "relative",
    py: 18,
    px: { xs: 0, md: 0 },
    background:
      "linear-gradient(180deg, rgba(6,6,12,0.95) 0%, rgba(8,8,15,0.98) 100%)",
    overflow: "hidden",
  }}
>
  <Typography
    variant="h2"
    sx={{
      textAlign: "center",
      fontWeight: 900,
      mb: 10,
      fontSize: { xs: "2.8rem", md: "3.8rem" },
      letterSpacing: 2,
     background: "linear-gradient(90deg, #00e676, #00bcd4, #00e676)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
             animation: "shine 3s linear infinite"
    }}
  >
    Skills
  </Typography>

  <Box
    sx={{
      display: "flex",
      width: "max-content",
      animation: "scrollLeft 25s linear infinite",
      "@keyframes scrollLeft": {
        "0%": { transform: "translateX(0)" },
        "100%": { transform: "translateX(-50%)" },
      },
      "&:hover": {
        animationPlayState: "paused",
      },
    }}
  >
    {[
      { name: "Python", img: "/python.png" },
      { name: "C", img: "/c.png" },
      { name: "MERN", img: "/mern.png" },
      { name: "HTML", img: "/html.png" },
      { name: "CSS", img: "/css.png" },
      { name: "Python", img: "/python.png" },
      { name: "C", img: "/c.png" },
      { name: "MERN", img: "/mern.png" },
      { name: "HTML", img: "/html.png" },
      { name: "CSS", img: "/css.png" },
].map((skill, index) => (
    <Box
      key={index}
      sx={{
        minWidth: 220,
        height: 150,
        mx: 3,
        borderRadius: 4,
        backdropFilter: "blur(15px)",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(0,230,118,0.2)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transition: "0.4s",
        "&:hover": {
          transform: "translateY(-10px)",
          boxShadow: "0 15px 40px rgba(0,230,118,0.3)",
          borderColor: "#00e676",
        },
      }}
    >
      <Box
        component="img"
        src={skill.img}
        alt={skill.name}
        sx={{
          width: 60,
          height: 60,
          objectFit: "contain",
          mb: 2,
        }}
      />

      <Typography
        sx={{
          fontWeight: 600,
          fontSize: "1.1rem",
          color: "#ffffff",
        }}
      >
        {skill.name}
      </Typography>
    </Box>
))}
  </Box>
</Box>
      {/* ================= PROJECTS SECTION ================= */}
      <Box
      id="projects"
        sx={{
          background: "linear-gradient(135deg, #050505, #0a0a0a)",
          color: "#ffffff",
          px: { xs: 3, md: 8 },
          py: 12,
        }}
      >
        <Typography
          variant="h3"
          sx={{
            textAlign: "center",
            fontWeight: 700,
            mb: 8,
           background: "linear-gradient(90deg, #00e676, #00bcd4, #00e676)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
             animation: "shine 3s linear infinite"
          }}
        >
          Projects
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 5,
          }}
        >
          {[
            {
              title: "AI Voice Bank",
              desc: "AI-powered voice banking system.",
              image: "/ai-voice-bank.png",
              link: "https://github.com/Dhanux05/Ai-Voice-Bank",
            },
            {
              title: "Delusion AI",
              desc: "Deepfakes are identified using AI.",
              image: "/delusion-ai.png",
              link: "https://github.com/Dhanux05/Delusion-AI",
            },
            {
              title: "My Portfolio",
              desc: "My personal portfolio website.",
              image: "/my-portfolio.png",
              link: "https://dhanushkumar.co.in",
            },
          ].map((project, index) => (
            <Box
              key={index}
              sx={{
                p: 4,
                borderRadius: 4,
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                transition: "0.4s ease",
                "&:hover": {
                  transform: "translateY(-10px)",
                  boxShadow: "0 20px 40px rgba(0, 230, 118, 0.2)",
                },
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                {project.title}
              </Typography>

              {project.image && (
                <Box
                  component="img"
                  src={project.image}
                  alt={`${project.title} preview`}
                  sx={{
                    width: "100%",
                    borderRadius: 3,
                    mb: 2,
                    border: "1px solid rgba(255,255,255,0.12)",
                  }}
                />
              )}

              <Typography sx={{ color: "#cccccc", mb: 3 }}>
                {project.desc}
              </Typography>

              <Button
                component="a"
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                sx={{
                  background: "linear-gradient(90deg, #00e676, #00bcd4)",
                  fontWeight: 600,
                }}
              >
                View Project
              </Button>
            </Box>
          ))}
        </Box>
      </Box>
      {/* ================= CONTACT SECTION ================= */}
<Box
  id="contact"
  sx={{
    background: "linear-gradient(135deg, #07070f, #0d0d18)",
    color: "#ffffff",
    px: { xs: 3, md: 8 },
    py: 14,
  }}
>
  <Box
    sx={{
      maxWidth: "1000px",
      mx: "auto",
      p: { xs: 4, md: 6 },
      borderRadius: 4,
      backdropFilter: "blur(20px)",
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(0,230,118,0.15)",
    }}
  >
    {/* Title */}
    <Typography
      variant="h3"
      sx={{
        fontWeight: 800,
        mb: 2,
        background: "linear-gradient(90deg, #00e676, #00bcd4)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      Contact Form
    </Typography>

    <Typography sx={{ color: "#b0b0b0", mb: 6 }}>
      You can also contact me directly at <b>dhanushkumar.r0000@gmail.com</b> or drop your info here.
    </Typography>

    {/* Form */}
    <Box
      component="form"
      onSubmit={handleContactSubmit}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
    >
      {/* Row 1 */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          rowGap: 3,
          columnGap: 4,
        }}
      >
        <Box>
          <Typography sx={{ mb: 1 }}>Full name</Typography>
          <Box
            component="input"
            name="name"
            placeholder="Your Name"
            value={contactForm.name}
            onChange={handleContactChange("name")}
            sx={{
              width: "100%",
              boxSizing: "border-box",
              p: 2,
              borderRadius: 2,
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.05)",
              color: "#fff",
              outline: "none",
              "&:focus": {
                borderColor: "#00e676",
              },
            }}
          />
        </Box>

        <Box>
          <Typography sx={{ mb: 1 }}>Email Address</Typography>
          <Box
            component="input"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={contactForm.email}
            onChange={handleContactChange("email")}
            sx={{
              width: "100%",
              boxSizing: "border-box",
              p: 2,
              borderRadius: 2,
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.05)",
              color: "#fff",
              outline: "none",
              "&:focus": {
                borderColor: "#00e676",
              },
            }}
          />
        </Box>
      </Box>

      {/* Message */}
      <Box>
        <Typography sx={{ mb: 1 }}>Your Message</Typography>
        <Box
          component="textarea"
          rows={5}
          name="message"
          placeholder="Tell me about your project,"
          value={contactForm.message}
          onChange={handleContactChange("message")}
          sx={{
            width: "100%",
            boxSizing: "border-box",
            p: 2,
            borderRadius: 2,
            border: "1px solid rgba(255,255,255,0.1)",
            background: "rgba(255,255,255,0.05)",
            color: "#f5f7ff",
            outline: "none",
            resize: "none",
            "::placeholder": {
              color: "rgba(245, 247, 255, 0.72)",
            },
            "&:focus": {
              borderColor: "#00e676",
            },
          }}
        />
      </Box>

      <Typography sx={{ color: "rgba(245, 247, 255, 0.82)", fontSize: "0.9rem" }}>
        I'll never share your data with anyone else. Pinky promise!
      </Typography>

      {contactStatus.text ? (
        <Typography
          sx={{
            color: contactStatus.type === "success" ? "#00e676" : "#ff6b6b",
            fontWeight: 600,
            fontSize: "0.95rem",
          }}
        >
          {contactStatus.text}
        </Typography>
      ) : null}

      {/* Submit Button */}
      <Button
        type="submit"
        variant="contained"
        disabled={isSending}
        sx={{
          mt: 2,
          py: 1.8,
          fontWeight: 600,
          borderRadius: 3,
          background: "linear-gradient(90deg, #00e676, #00bcd4)",
          transition: "0.3s",
          "&:hover": {
            transform: "translateY(-3px)",
            boxShadow: "0 10px 30px rgba(0,230,118,0.4)",
          },
        }}
      >
        {isSending ? "Sending..." : "Send Message ->"}
      </Button>
    </Box>
  </Box>
</Box>
      {/* ================= FOOTER ================= */}
<Box
  sx={{
    background: "linear-gradient(135deg, #0f0f0f, #1a1a1a)",
    py: 5,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    borderTop: "1px solid rgba(255,255,255,0.08)",
  }}
>
  {/* Social Icons */}
  <Box sx={{ display: "flex", gap: 4 }}>
    {/* LinkedIn */}
    <Box
      component="a"
      href="https://www.linkedin.com/in/dhanush-kumar-r-a92564259/"
      target="_blank"
      rel="noopener noreferrer"
      sx={{
        color: "#00e676",
        fontSize: 35,
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-6px) scale(1.1)",
          color: "#00bcd4",
          textShadow: "0 0 15px rgba(0, 230, 118, 0.8)",
        },
      }}
    >
      <LinkedInIcon fontSize="inherit" />
    </Box>

    {/* GitHub */}
    <Box
      component="a"
      href="https://github.com/Dhanux05"
      target="_blank"
      rel="noopener noreferrer"
      sx={{
        color: "#00e676",
        fontSize: 35,
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-6px) scale(1.1)",
          color: "#ffffff",
          textShadow: "0 0 15px rgba(0, 188, 212, 0.8)",
        },
      }}
    >
      <GitHubIcon fontSize="inherit" />
    </Box>
  </Box>

  {/* Copyright */}
  <Typography
    sx={{
      color: "#777",
      fontSize: "0.85rem",
      mt: 3,
    }}
  >
    © {new Date().getFullYear()} Dhanush Kumar R | All rights reserved.
  </Typography>
</Box>
    </Box>
  );
}

