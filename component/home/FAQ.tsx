"use client";

import {
  Box,
  Container,
  Stack,
  Typography,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  IconButton,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useState } from "react";

const faqData = [
  {
    question: "Can I enroll in multiple courses at once?",
    answer:
      "Absolutely! You can enroll in multiple courses simultaneously and access them at your convenience.",
    extra: "Enrollment Process for Different Courses",
  },
  {
    question: "What kind of support can I expect from instructors?",
    answer:
      "Our instructors provide guidance, doubt support and practical insights throughout the course.",
  },
  {
    question:
      "Are the courses self-paced or do they have specific start and end dates?",
    answer:
      "Most of our courses are self-paced but some have structured schedules.",
  },
  {
    question: "Are there any prerequisites for the courses?",
    answer:
      "Some advanced courses require basic knowledge. Details are mentioned in course description.",
  },
  {
    question: "Can I download the course materials for offline access?",
    answer: "Yes, selected materials are downloadable for offline access.",
  },
];

const FAQ = () => {
  const [expanded, setExpanded] = useState<number | false>(0);

  const handleChange = (index: number) => {
    setExpanded(expanded === index ? false : index);
  };

  return (
 
      <Stack direction="column" sx={{p:{xs:2,md:4}}}>
    <Container
      maxWidth="xl" 
      sx={{ height: "100%", mt: 15 ,bgcolor: "#FFFFFF",
     
        p: { md: "80px" ,xs:"24px"},
       columnGap:"80px",
        borderRadius: 2,}}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={8}   
        alignItems={{ xs: "center", md: "flex-start" }}
      >
        {/* title box  */}
        <Box flex={0.5} sx={{ textAlign: "start"  }}>
          <Typography
            variant="h4"
            fontWeight={600}
            color="#262626"
            fontSize={{ md: "38px", xs: "28px" }}
            // textAlign="start"
          >
            Frequently Asked Questions
          </Typography>

          <Typography
            variant="body2"
            sx={{ mt: 2, width: { md: "80%" } }}
            color="text.secondary"
          >
            Still you have any questions? Contact our Team via
            support@skillbridge.com
          </Typography>

          <Button
            sx={{
              mt: 4,
              px: 3,
              py: 1,
              bgcolor: "#F1F1F3",
              color: "#262626",
              borderRadius: 2,
              textTransform: "none",
            }}
          >
            See All FAQ’s
          </Button>
        </Box>

        {/* RIGHT SIDE */}
        <Box flex={1.5}>
          {faqData.map((item, index) => (
            <Accordion
              key={index}
              expanded={expanded === index}
              onChange={() => handleChange(index)}
              sx={{p:1,
                boxShadow: "none",
                mb: 2,
                borderRadius: 2,
                border: "1px solid #E4E4E7",
                "&:before": { display: "none" },
              }}
            >
              <AccordionSummary
                expandIcon={
                  <Box
                    sx={{
                      bgcolor: expanded === index ? "#FFF4E5" : "#F1F1F3",
                      borderRadius: 1,
                      p:1
                    }}
                  >
                   { expanded === index ? (
                      <CloseIcon fontSize="small" />
                    ) : (
                      <AddIcon fontSize="small" />
                    )}
                  </Box>
                }
              >
                <Typography fontWeight={500}>{item.question}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: item.extra ? 3 : 0, textAlign: "start" }}
                >
                  {item.answer}
                </Typography>
                {item.extra && (
                  <Box
                    sx={{
                      bgcolor: "#F7F7F8",
                      p: 1,
                      borderRadius: 2,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography variant="body2" textAlign="start">
                      {item.extra}
                    </Typography>
                    <IconButton sx={{ bgcolor: "#FFFFFF" }}>
                      {" "}
                      <ArrowForwardIcon fontSize="small" />
                    </IconButton>
                  </Box>
                )}
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Stack>
    </Container>
      </Stack>

  );
};

export default FAQ;
