import { Box, styled, Typography } from "@mui/material";
import LinkInLogo from "../assets/linkedin.svg";
import GitHubLogo from "../assets/github.svg";
import Twitter from "../assets/twitter.svg";
import Insta from "../assets/instagram.svg";
import { ExpressWordmark } from "../assets/svg/ExpressWordmark.js";
import { MongodbWordmark } from "../assets/svg/MongodbWordmark.js";
import { Node } from "../assets/svg/Node.js";
import { ReactjsFill } from "../assets/svg/ReactjsFill.js";
import { NextJs } from "../assets/svg/Next.js";

// Main container
const HeroCont = styled(Box)`
  height: auto;
  max-width: 88%;
  margin: 10px auto;
  display: flex;
  justify-content: space-between;
  color: #ffffff;

  gap: 2rem;
  flex-wrap: wrap;

`;

// Left and Right content box
const LeftBox = styled(Box)`
  width: 100%;
  max-width: 32%;
  min-width: 280px;
`;

const RightBox = styled(Box)`
  width: 110%;
  max-width: 60%;
  min-width: 300px;

   
`;

// Typography
const AboutText = styled(Typography)`
  font-family: "Bebas Neue", sans-serif;
  font-size: 72px;
  line-height: 1;
  margin-bottom: 20px;
  color: #d3e97a;
`;

const HeadingBox = styled(Typography)`
  font-family: sans-serif;
  font-size: 22px;
  font-weight: 600;
  margin-top: 20px;
  margin-bottom: 5px;
  color: #eeeeee;
`;

const Education = styled(Typography)`
  font-size: 16px;
  color: #bbbbbb;
  letter-spacing: 0.5px;
  padding-left: 20px;
  margin-top: 6px;
  line-height: 1.7;
`;

const IntroText = styled(Typography)`
  font-family: sans-serif;
  font-size: 23px;
  font-weight: 500;
  letter-spacing: 1.2px;
  color: #e0e0e0;
`;

const DescText = styled(Typography)`
  font-size: 14px;
  color: #c0c0c0;
  letter-spacing: 1px;
  margin-top: 1.5rem;
  line-height: 1.8;
`;

// Skills & Social
const SkillsRow = styled(Box)`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 1rem 0 0 20px;
`;

const Skills = styled(Box)`
  background-color: #1e1e1e;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 36px;
    height: 36px;
  }
`;

const ButtonRow = styled(Box)`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1.5rem;
  margin-left: 20px;
`;

const Links = styled(Box)`
  background-color: #222222;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  box-shadow: 0 0 0 rgba(0, 0, 0, 0);

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 0 10px rgba(211, 233, 122, 0.4);
  }

  img {
    width: 26px;
    height: 26px;
    object-fit: contain;
  }
`;

export default function AboutCont() {
  return (
    <HeroCont>
      {/* Left side */}
      <LeftBox>
        <AboutText>ABOUT ME</AboutText>

        <HeadingBox>Education:</HeadingBox>
        <Education>
          I am a student of BSCS 4th semester studying Computer Science from
          Superior College, Gujranwala.
        </Education>

        <HeadingBox>Skills:</HeadingBox>
        <SkillsRow>
          <Skills>
            <ExpressWordmark />
          </Skills>
          <Skills>
            <ReactjsFill />
          </Skills>
          <Skills>
            <Node />
          </Skills>
          <Skills>
            <MongodbWordmark />
          </Skills>
        </SkillsRow>

        <HeadingBox>Learning:</HeadingBox>
        <SkillsRow>
          <Skills>
            <NextJs />
          </Skills>
        </SkillsRow>
      </LeftBox>
{/* Right side */}
<RightBox>
  <IntroText>
    I'm Huzaifa Gujjar, a dedicated MERN Stack Developer with a passion for building 
    modern, efficient, and secure web applications from the ground up.
  </IntroText>

  <DescText>
    With expertise in MongoDB, Express.js, React, and Node.js, I specialize in 
    developing full-stack applications that are scalable and user-focused. 
    I love solving real-world problems with clean code and thoughtful design. 
    Whether it’s crafting REST APIs, managing user authentication, or building 
    sleek frontends, I enjoy turning ideas into reality through code.
    <br /><br />
    I'm constantly learning and exploring new technologies to stay ahead in 
    this fast-moving industry. Let’s connect and build something amazing!
  </DescText>

  <HeadingBox>Social Links:</HeadingBox>

  <ButtonRow>
    <a
      href="https://www.linkedin.com/in/huzaifagujjar678"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Links>
        <img src={LinkInLogo} alt="LinkedIn" />
      </Links>
    </a>
    <a
      href="https://github.com/huzaifagujjar678"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Links>
        <img src={GitHubLogo} alt="GitHub" />
      </Links>
    </a>
    <a
      href="https://x.com/huzaifa_gujjar_"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Links>
        <img src={Twitter} alt="Twitter" />
      </Links>
    </a>
    <a
      href="https://www.instagram.com/huzaifa_gujjar_678/"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Links>
        <img src={Insta} alt="Instagram" />
      </Links>
    </a>
  </ButtonRow>
</RightBox>

    </HeroCont>
  );
}
