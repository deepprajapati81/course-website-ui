import {
  Box,
  Container,
  Typography,
  Stack,
  Paper,
  Button,
  Divider,
} from "@mui/material";
import BoltIcon from "@mui/icons-material/ElectricBolt";
import { AssetContatiner } from "@/assests/AssetProvider";
import Image from "next/image";
const HeroSection = () => {
  const assets = AssetContatiner();
  return (
    <>
      <Container maxWidth="xl" >
        <Stack
          direction="row"
          justifyContent="center"
          alignItems="center"
          spacing={2}
          sx={{ mb: 2, p: 1 }}
          // bgcolor="#FCFCFD"
        
        >
          <Box sx={{bgcolor:"#FCFCFD", display:"flex",p:{xs:1,sm:2},borderRadius:2,gap:1 , flexDirection:"row",justifyContent:"center",alignItems:"center"}}>
            <Paper
            elevation={0}
            sx={{
              bgcolor: "#FFF4E5",
              p: 1,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <BoltIcon />
          </Paper>

          <Typography
            variant="h4"
            fontWeight="bold"
            sx={{
              color: "#1A1A1A",
              fontSize: { xs: "14px", lg: "36px", sm: "34px" },
            }}
          >
            <Box component="span" sx={{ color: "#FF9500" }}>
              Unlock
            </Box>{" "}
            Your Creative Potential
          </Typography>
          </Box>
        </Stack>

        {/* Subtitle */}
        <Typography
          variant="h6"
          sx={{
            mb: 1,
            color: "#262626",
            fontSize: { xs: "24px", lg: "28px", xl: "38px" },
          }}
        >
          with Online Design and Development Courses.
        </Typography>

        <Typography
          variant="body2"
          sx={{
            mb: 4,
            color: "#262626",
            fontSize: { xs: "14px", lg: "16px", xl: "18px" },
          }}
        >
          Learn from Industry Experts and Enhance Your Skills.
        </Typography>

        {/* Buttons */}
        <Stack direction="row" spacing={2} justifyContent="center">
          <Button
            variant="contained"
            sx={{
              fontSize:{md:"18px",xs:"10px"},
              bgcolor: "#FF9500",
              px: { lg: "24px", xs: "10px" },
              py: { lg: "16px", xs: "14px" },
              gapX: 2,
              "&:hover": {
                bgcolor: "#e68900",
              },
            }}
            size="small"
          >
            Explore Courses
          </Button>

          <Button
            sx={{
              bgcolor: "#FFFFFF",
              color: "#262626",
              px: { lg: "24px", xs: "10px" },
              py: { lg: "16px", xs: "14px" },
               fontSize:{md:"18px",xs:"10px"},
              gapX: 2,
            }}
            size="small"
          >
            View Pricing
          </Button>
        </Stack>

        {/* brand */}
        <Box
          sx={{
            backgroundColor: "#FCFCFD",
            p: "30px",
            mt: "60px",
            borderRadius: "5px",
            overflow: "hidden",
          }}
        >
          <Stack
            direction="row"
            spacing={4}
            alignItems="center"
            justifyContent="space-between"
            sx={{
              flexWrap: "nowrap",
              rowGap: { xs: 3, md: 0 },
            }}
            divider={
              <Divider
                orientation="vertical"
                flexItem
                sx={{ display: "block" }}
              />
            }
          >
            {assets.map((logo, index) => (
              <Image src={logo} alt="logo" key={index} />
            ))}
          </Stack>
        </Box>
      </Container>
    </>
  );
};

export default HeroSection;
