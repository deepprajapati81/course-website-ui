import React from "react";
import { Box} from "@mui/material";

import HeroSection from "@/component/home/HeroSection";
import BenefitSection from "@/component/home/BenefitSection";
import CourseSection from "@/component/home/CourseSection";
import TestimonialSection from "@/component/home/TestimonialSection";
import Footer from "@/component/common/Footer";
import FAQ from "@/component/home/FAQ";
import Pricing from "@/component/home/Pricing";
const HomePage = () => {
  return (
      <Box
      sx={{
      
        textAlign: "center",
        rowGap:7
      }}
    >
      <HeroSection/>
      <BenefitSection/>
      <CourseSection/>
      <TestimonialSection/>
      <Pricing/>
      <FAQ/>
      {/* <Footer/> */}
    </Box>
  );
};

export default HomePage;
