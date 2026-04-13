import {
  Box,
  Container,
  Typography,
  Stack,
  Paper,
  Button,
  Divider,
} from "@mui/material";
import PricingCard from "./PricingCard";

const Pricing = () => {

    const freeFeatures = [
    { text: "Access to selected free courses.", available: true },
    { text: "Limited course materials and resources.", available: true },
    { text: "Basic community support.", available: true },
    { text: "No certification upon completion.", available: true },
    { text: "Ad-supported platform.", available: true },
    { text: "Access to exclusive Pro Plan community forums.", available: false },
    { text: "Early access to new courses and updates.", available: false },
  ];

  const proFeatures = [
    { text: "Unlimited access to all courses.", available: true },
    { text: "Unlimited course materials and resources.", available: true },
    { text: "Priority support from instructors.", available: true },
    { text: "Course completion certificates.", available: true },
    { text: "Ad-free experience.", available: true },
    { text: "Access to exclusive Pro Plan community forums.", available: true },
    { text: "Early access to new courses and updates.", available: true },
  ];
    
  return (
    <Stack direction="column" sx={{ height: "100%", mt: 15, minWidth: "100%" }}>
      <Container maxWidth="xl">
        <Box>
          <Typography
            variant="h3"
            textAlign="start"
            color="#262626"
            fontSize={{ md: "38px", xs: "30px" }}
          >
            Our Pricing
          </Typography>
          <Stack
            direction={{ md: "row", xs: "column" }}
            spacing={5}
            sx={{ columnGap: { lg: 20 }, mt: 2 }}
          >
            <Typography
              variant="body2"
              sx={{ width: { md: "80%" } }}
              textAlign="start"
            >
              Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam
              eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac
              cum eget habitasse in velit fringilla feugiat senectus in.
            </Typography>
              <Stack justifyContent="center" alignItems="center" direction="column">
                  <Box
              sx={{
                width:"220px",
                height:"69px",
                display: "flex",
                justifyContent:"center",
                p: 1,
                columnGap: { lg: 2 },
                bgcolor: "white",
                borderRadius: 2,
              }}
            >
              <Button
                sx={{
                  right: 0,
                  bgcolor: "#FF9500",

                  color: "#262626",
                }}
              >
                Monthly{" "}
              </Button>
              <Button
                sx={{
                  width: { md: "10%", xs: "40%", sm: "20%" },
                  p: 1,
                  right: 0,

                  color: "#262626",
                }}
              >
                Yearly{" "}
              </Button>
            </Box>
              </Stack>
          </Stack>
        </Box>

        {/* pricing box */}
        <Stack direction={{sm:"column",md:"row"}} spacing={4} rowGap={2}
          sx={{bgcolor: "#FFFFFF", mt: "25px", borderRadius: 2 , p:{md:"80px",xs:"20px"}}}
        >
            <PricingCard plan="Free paln" features={freeFeatures} price={0}></PricingCard>
            <PricingCard plan="Pro paln" features={proFeatures} price={79}></PricingCard>
        </Stack>
      </Container>
    </Stack>
  );
};

export default Pricing;
