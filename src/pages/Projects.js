import { Box, styled, Typography } from "@mui/material";
import Navbar from '../components/Navbar';
import ProjectCont from "../components/ProjectCont";

// Wrapper for the whole page
const Cont = styled(Box)`
  min-height: 100vh;
  background-color: #0a0a0a;
  color: white;
  display: flex;
  flex-direction: column;

  @media (max-width: 1176px) {
    min-height: h-screen;
  }
`;

// Hero section with title and subtitle
const HeroCont = styled(Box)`
  margin: 30px 0px;
  padding-left: 3rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;

  @media (max-width: 768px) {
    padding-left: 1.5rem;
  }

  @media (max-width: 480px) {
    padding-left: 1rem;
  }
`;

// Large heading
const IntroText = styled(Typography)`
  font-family: "Bebas Neue", sans-serif;
  font-size: 60px;
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: 2px;
  color: #d3e97a;

  @media (max-width: 768px) {
    font-size: 35px;
  }

  @media (max-width: 480px) {
    font-size: 28px;
  }
`;

// Subtitle/description text
const DescText = styled(Typography)`
  font-size: 16px;
  color: #c7c7c7;
  letter-spacing: 1px;
  max-width: 720px;
  line-height: 1.6;
  font-weight: 300;

  @media (max-width: 768px) {
    font-size: 14px;
  }

  @media (max-width: 480px) {
    font-size: 12px;
  }
`;

export default function Projects() {
  return (
    <Cont>
      <Navbar />
      <HeroCont>
        <IntroText>Featured Projects</IntroText>
        <DescText>
          Here are some of the selected projects that showcase my passion for front-end development.
          These reflect my experience with modern JavaScript frameworks, responsive design, and engaging UI/UX.
        </DescText>
      </HeroCont>
      <ProjectCont/>
    </Cont>
  );
}
