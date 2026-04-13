'use client'
import {
  Container,
  Box,
  Typography,
  Stack,
  Button,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material";
import Image from "next/image";
import person1 from "@/assests/person1.png";
import person2 from "@/assests/person2.png";
import person3 from "@/assests/person3.png";
import person4 from "@/assests/person4.png";
import { useState } from "react";
const testimonials = [
  {
    description:
      "The web design course provided a solid foundation for me. The instructors were knowledgeable and supportive, and the interactive learning environment was engaging. I highly recommend it",
    name: "Sarah L",
    image: person1,
  },
  {
    description:
      "The UI/UX design course exceeded my expectations. The instructor's expertise and practical assignments helped me improve my design skills. I feel more confident in my career now. Thank you!",
    name: "Jason M",
    image: person2,
  },
  {
    description:
      "The mobile app development course was fantastic! The step-by-step tutorials and hands-on projects helped me grasp the concepts easily. I'm now building my own app. Great course!",
    name: "Emily R",
    image: person3,
  },
  {
    description:
      "I enrolled in the graphic design course as a beginner, and it was the perfect starting point. The instructor's guidance and feedback improved my design abilities significantly. I'm grateful for this course!",
    name: "Michael K",
    image: person4,
  },
];

const TestimonialSection = () => {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <Stack direction="column" sx={{ height: "100%", mt: 15, width: "100%" }}>
      <Container maxWidth="xl">
        <Box>
          <Typography
            variant="h3"
            textAlign="start"
            color="#262626"
            fontSize={{ md: "38px", xs: "30px" }}
          >
            Our Testimonials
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

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 4,
            mt: 6,
          }}
        >
          {testimonials.map((t) => (
            <Card
              key={t.name}
              sx={{
                width: {
                  xs: "100%",
                  md: "calc(50% - 16px)",
                },
                borderRadius: 3,
                boxShadow: 0,
                bgcolor: "#FFFFFF",
                transition: "0.3s",
                "&:hover": { boxShadow: 6 },
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <CardContent
                sx={{
                  padding: 0,
                  "&:last-child": {
                    paddingBottom: 0,
                  },
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ color: "#4C4C4D", mb: 4, textAlign: "start", p: 2 , display: "-webkit-box",
              overflow: "hidden",
              WebkitBoxOrient: "vertical",
             WebkitLineClamp: expanded === t.name ? "unset" : 2,}}
                >
                  {t.description}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    bgcolor: "#FCFCFD",
                    p: 2,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Image src={t.image} alt={t.name} width={50} height={50} />
                    <Typography fontWeight={500}>{t.name}</Typography>
                  </Box>

                  <Button
                    variant="outlined"
                     onClick={() =>
    setExpanded(expanded === t.name ? null : t.name)
  }
                    sx={{
                      px: 2,
                      py: 1.5,
                      bgcolor: "#F7F7F8",
                      borderColor: "#F1F1F3",
                      color: "#262626",
                      textTransform: "none",
                      fontSize: "14px",
                    }}
                  >
                     {expanded === t.name ? "Read Less" : "Read Full Story"}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Stack>
  );
};

export default TestimonialSection;
