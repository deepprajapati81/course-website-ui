import { NorthEast } from "@mui/icons-material";
import course1 from "@/assests/course1.png";
import course2 from "@/assests/course2.png";
import course3 from "@/assests/course3.png";
import course4 from "@/assests/course4.png";
import course5 from "@/assests/course5.png";
import course6 from "@/assests/course6.png";
import {
  Container,
  Box,
  Typography,
  Stack,
  Button
} from "@mui/material";
import CourseCard from "./CourseCard";

const courses = [
  {
    id: 1,
    title: "Web Design Fundamentals",
    category: "Design",
    duration:4,
    level:"Beginner",
    instructor: "Emily Johnson",
    description:
      "Learn the fundamentals of web design, including HTML, CSS, and responsive design principles. Develop the skills to create visually appealing and user-friendly websites.",
    image: course1,
  },
  {
    id: 2,
    title: "UI/UX Design",
    category: "Design",
    duration:6,
    level:"Intermediate",
    instructor: "Emily Johnson",
    description:
      "Master the art of creating intuitive user interfaces and enhancing user experiences. Learn user research, wireframing, prototyping, and usability testing techniques.",
    image: course2,
  },
  {
    id: 3,
    title: "Mobile App Development",
    category: "Development",
    duration:8,
    level:"Intermediate",
    instructor: "David Brown",
    description:
      "Dive into the world of mobile app development. Learn to build native iOS and Android applications using industry-leading frameworks. Create functional and feature-rich apps.",
    image: course3,
  },
  {
    id: 4,
    title: "Graphic Design for Beginners",
    category: "Design",
    duration:10,
    level:"Beginner",
    instructor: "Sarah Thompson",
    description:
      "Discover the foundations of graphic design, including typography, color theory, layout design, and image manipulation techniques. Create visually stunning designs for print and digital media.",
    image: course4,
  },
  {
    id: 5,
    title: "Front-End Web Development",
    category: "Development",
    duration:10,
    level:"Intermediate",
    instructor: "Michael Adams",
    description:
      "Become proficient in front-end web development. Learn HTML, CSS, JavaScript, and responsive frameworks like Bootstrap and React. Build interactive and responsive websites.",
    image: course5,
  },
  {
    id: 6,
    title: "Advanced JavaScript",
    category: "Development",
    duration:8,
    level:"Advance",
    instructor: "James Anderson",
    description:
      "Take your JavaScript skills to the next level. Explore advanced concepts such as closures, prototypes, async programming, and modern ES6+ features. Build scalable and efficient applications.",
    image: course6,
  },
];

const CourseSection = () => {
  return (
    <Stack direction="column" sx={{ height: "100%", mt: 15 ,width:"100%"}}>
      <Container maxWidth="xl" >
        <Box>
          <Typography
            variant="h3"
            textAlign="start"
            color="#262626"
            fontSize={{ md: "38px", xs: "30px" }}
          >
            Our Courses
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

        <Container maxWidth="xl"  sx={{ display: "flex", flexWrap: "wrap", gap:"20px", mt: 7.5,padding:0,":last-child":{padding:0}}}>
          {courses.map((course, index) => (
            <CourseCard course={course} key={index} />
          ))}
        </Container>
      </Container>
    </Stack>
  );
};

export default CourseSection;
