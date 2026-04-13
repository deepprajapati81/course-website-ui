import { Box, Container, Stack, Typography, IconButton } from "@mui/material";
import logo from "@/public/logo.png";
import Image from "next/image";
import EmailIcon from "@mui/icons-material/Email";
import CallIcon from "@mui/icons-material/Call";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import FacebookIcon from "@mui/icons-material/Facebook";
import XIcon from "@mui/icons-material/X";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const Footer = () => {
  return (
   <Stack direction="column" sx={{ height: "100%", mt: 15 ,width:"100%",bgcolor: "#FFFFFF",pb:4, pt: { xs: 6, md: 10 }, px:{md:"40px",xs:"20px"}}}>
    

      <Container maxWidth="xl"  >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 6, md: 4 }}
          justifyContent="space-between"
        >
          {/* Left Section */}
          <Box textAlign={{ xs: "center", md: "left" }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-start" ,
                mb: 2,
              }}
            >
              <Box
                sx={{
                  bgcolor: "#FF9500",
                  p: 1,
                  borderRadius: 2,
                  display: "flex",
                }}
              >
                <Image src={logo} alt="logo" width={30} height={30} />
              </Box>
            </Box>

            <Stack spacing={1} alignItems="flex-start" >
              <Stack direction="row" spacing={1}  textAlign="start">
                <EmailIcon fontSize="small" />
                <Typography variant="body2">
                  hello@skillbridge.com
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1} textAlign="start">
                <CallIcon fontSize="small" />
                <Typography variant="body2">
                  +91 91813 23 2309
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1} textAlign="start">
                <LocationOnIcon fontSize="small" />
                <Typography variant="body2">
                  Somewhere in the World
                </Typography>
              </Stack>
            </Stack>
          </Box>

          {/* Middle Section */}
          <Stack
            direction="row"
            spacing={6}
            justifyContent="start"
            textAlign={{ xs: "start", md: "left" }}
          >
            <Box >
              <Typography variant="h6" gutterBottom>
                Home
              </Typography>
              <Typography variant="body2">Benefits</Typography>
              <Typography variant="body2">Our Courses</Typography>
              <Typography variant="body2">Our Testimonials</Typography>
              <Typography variant="body2">Our FAQ</Typography>
            </Box>

            <Box>
              <Typography variant="h6" gutterBottom>
                About Us
              </Typography>
              <Typography variant="body2">Company</Typography>
              <Typography variant="body2">Achievements</Typography>
              <Typography variant="body2">Our Goals</Typography>
            </Box>
          </Stack>

          {/* social Section */}
          <Box textAlign={{ xs: "start", md: "left" }}>
            <Typography variant="h6" gutterBottom>
              Social Profiles
            </Typography>

            <Stack
              direction="row"
              spacing={1}
              justifyContent={{ xs: "flex-start", md: "flex-start" }}
            >
              <IconButton sx={{ bgcolor: "#F1F1F3" }}>
                <FacebookIcon />
              </IconButton>

              <IconButton sx={{ bgcolor: "#F1F1F3" }}>
                <XIcon />
              </IconButton>

              <IconButton sx={{ bgcolor: "#F1F1F3" }}>
                <LinkedInIcon />
              </IconButton>
            </Stack>
          </Box>
        </Stack>

        {/* copy right */}
        <Box
          sx={{
            borderTop: "1px solid #E4E4E7",
            mt: 6,
            pt: 3,
            textAlign: "center",
          }}
        >
          <Typography variant="body2" color="text.secondary">
            © 2023 Skillbridge. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Stack>
  );
};

export default Footer;