import { NorthEast } from "@mui/icons-material";
import {
  Container,
  Box,
  Typography,
  Stack,
  Button,
  Card,
  CardContent,
  CardActionArea,
  IconButton,
} from "@mui/material";

const benefits = [
  {
    number: "01",
    title: "Flexible Learning Schedule",
    description:
      "Fit your coursework around your existing commitments and obligations.",
  },
  {
    number: "02",
    title: "Expert Instruction",
    description:
      "Learn from industry experts who have hands-on experience in design and development.",
  },
  {
    number: "03",
    title: "Diverse Course Offerings",
    description:
      "Explore a wide range of design and development courses covering various topics.",
  },
  {
    number: "04",
    title: "Updated Curriculum",
    description:
      "Access courses with up-to-date content reflecting the latest trends and industry practices.",
  },
  {
    number: "05",
    title: "Practical Projects and Assignments",
    description:
      "Develop a portfolio showcasing your skills and abilities to potential employers.",
  },
  {
    number: "06",
    title: "Interactive Learning Environment",
    description:
      "Collaborate with fellow learners, exchanging ideas and feedback to enhance your understanding.",
  },
];

const BenefitSection = () => {
  return (
    <Stack sx={{ height: "100%", mt: 15 }} direction="column">
      <Container maxWidth="xl" >
        <Box>
          <Typography
            variant="h3"
            textAlign="start"
            color="#262626"
            fontSize={{ md: "38px", xs: "30px" }}
          >
            Benefits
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
            <Button
              sx={{
                width: { md: "10%", xs: "40%", sm: "20%" },
                p: 1,
                right: 0,
                bgcolor: "#F1F1F3",
                color: "#262626",
              }}
            >
              View All{" "}
            </Button>
          </Stack>
        </Box>

        {/* card */}

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 4, mt: 7.5 }}>
          {benefits.map((item, index) => (
            <Stack
              key={index}
              sx={{
                width: {
                  xs: "100%",
                  sm: "100%",
                  md: "calc(33.333% - 24px)",
                  lg: "calc(33.333% - 24px)",
                },
              }}
            >
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  boxShadow: "none",
                  p: { md: "40px", xs: "30px" },
                  display: "flex",
                  flexDirection: "column",
                 
                }}
              >
                <CardContent
                  sx={{
                    flexGrow: 1,
                    display: "flex",
                    flexDirection: "column",
                    rowGap: "30px",
                    padding: 0,
                    ":last-child": { padding: 0 },
                  }}
                >
                  <Typography
                    variant="h3"
                    textAlign="end"
                    sx={{ fontWeight: 700 }}
                  >
                    {item.number}
                  </Typography>

                  <Box>
                    <Typography
                      textAlign="start"
                      variant="h6"
                      sx={{ fontWeight: 600, mb: 1 }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      textAlign="start"
                    >
                      {item.description}
                    </Typography>
                  </Box>
                </CardContent>
                <CardActionArea
                    sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2,
                    bgcolor: "#FCFCFD",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                     alignSelf: "flex-end",
                     mt:1
                  }}
                  > 
   <NorthEast />
                 </CardActionArea>
              
              </Card>
            </Stack>
          ))}
        </Box>
      </Container>
    </Stack>
  );
};

export default BenefitSection;
