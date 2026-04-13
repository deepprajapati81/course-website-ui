import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  CardActions,
  Button,
  Chip,
  Box,
  CardHeader,
  Stack,
} from "@mui/material";

import Image from "next/image";
import { start } from "repl";
const CourseCard = ({ course }: { course: any }) => {
  return (
    <Card
      sx={{
        width: {
          xs: "100%",
          md: "calc(50% - 10px)",
        },

        borderRadius: 3,
        boxShadow: 0,
        bgcolor: "#FFFFFF",
        color: "black",
        transition: "0.3s",
        p: {
          md: "40px",
          xs: "24px",
        },

        "&:hover": { boxShadow: 6 },
      }}
    >
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: { xs: 200, md: "266px" },
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <Image
          src={course.image}
          alt={course.title}
          fill
          style={{ objectFit: "cover" }}
        />
      </Box>
      <CardContent sx={{ padding: 0, ":last-child": { padding: 0 } }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          alignItems={{ xs: "flex-start", sm: "center" }}
          justifyContent={{ xs: "start", sm: "space-between" }}
          sx={{ mt: "24px" }}
        >
          <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
            <Button
              variant="outlined"
              sx={{
                p: 0.5,
                mr: 1,

                bgcolor: "inherit",
                color: "inherit",
                borderColor: "#F1F1F3",
              }}
            >
              {course.duration}
            </Button>
            <Button
              variant="outlined"
              sx={{
                p: 0.5,
                bgcolor: "inherit",
                color: "inherit",
                borderColor: "#F1F1F3",
              }}
            >
              {course.level}
            </Button>
          </Box>
          <Typography sx={{ textAlign: "start" }}>
            {course.instructor}
          </Typography>
        </Stack>

        <Stack sx={{ mb: " 24px  " }}>
          <Typography
            variant="subtitle1"
            sx={{
              mt: "24px",

              textAlign: "start",
              fontWeight: 600,
              fontsizr: { md: "24px" },
            }}
          >
            {course.title}
          </Typography>
          <Typography
            variant="subtitle2"
            sx={{
              textAlign: "start",
              color: "#4C4C4D",
              fontsizr: "18px",
              mt: 2,
              display: "-webkit-box",
              overflow: "hidden",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: 2,
            }}
          >
            {course.description}
          </Typography>
        </Stack>
      </CardContent>

      <Button
        variant="contained"
        fullWidth
        sx={{
          borderRadius: 2,
          textTransform: "none",
          bgcolor: "#F7F7F8",
          color: "#262626",
        }}
      >
        Get it now
      </Button>
    </Card>
  );
};

export default CourseCard;
