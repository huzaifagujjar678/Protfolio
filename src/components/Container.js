import { Box, Button, styled, Typography } from "@mui/material";
import Pic from ".././assets/Profile.jpg";
import LinkInLogo from "../assets/linkedin.svg";
import GitHubLogo from "../assets/github.svg";

// Main container
const HeroCont = styled(Box)`
  height: 88vh;
  max-width: 88%;
  margin: 0px auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0rem 3rem;
  color: #ffffff;
  gap: 3rem;
  flex-wrap: wrap;
  background-color: #0a0a0a;
  /* Increase height only when screen height is below 1176px */
  @media (max-width: 1176px) {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: auto;
  }

`;

// Left content
const TextBox = styled(Box)`
  max-width: 500px;
`;

// Buttons row
const ButtonRow = styled(Box)`
  display: flex;
  gap: 1.2rem;
  margin-top: 2.5rem;
  flex-wrap: wrap;
`;

const ContactMe = styled(Button)`
  background-color: #d3e97a;
  height: 54px;
  width: 187px;
  color: #000000;
  border-radius: 999px;
  font-weight: 600;
  font-size: 16px;
  text-transform: none;
  transition: all 0.3s ease-in-out;

  &:hover {
    background-color: #c8e058;
    transform: scale(1.03);
  }
`;

const Icons = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 17px;
`;

const IconLink = styled("a")`
  background-color: #222222;
  width: 54px;
  height: 54px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  box-shadow: 0 0 0 transparent;

  &:hover {
    transform: scale(1.1);
    background-color: #d3e97a;
    box-shadow: 0 0 8px rgba(211, 233, 122, 0.4);

    img {
      filter: brightness(0) saturate(100%) invert(10%) sepia(30%)
        saturate(2500%) hue-rotate(30deg);
    }
  }

  img {
    width: 28px;
    height: 28px;
    object-fit: contain;
    transition: 0.3s ease;
  }
`;

// Right image container
const ImageBox = styled(Box)`
  width: auto;
  height: 82vh;
  background-color: #1e1e1e;
  border-radius: 16px;
  box-shadow: 0 0 12px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Image = styled("img")`
  height: 100%;
  width: auto;
  object-fit: cover;
  border-radius: 16px;
`;

// Typography styles

const NameText = styled(Typography)`
  font-family: "Bebas Neue", sans-serif;
  font-size: 90px;
  font-weight: bold;
  letter-spacing: 10px;
  margin-top: 0;
  line-height: 1;
  color: #d3e97a;
`;


const IntroText = styled(Typography)`
  font-family: "Bebas Neue", sans-serif;
  font-size: 90px;
  margin-bottom: 0;
  line-height: 1;
  color: #ffffff;
`;

const DescText = styled(Typography)`
  font-size: 16px;
  color: #c7c7c7;
  letter-spacing: 1px;
  margin-top: 1.2rem;
  line-height: 1.6;
`;

export default function Container() {
  return (
    <HeroCont>
      {/* Left side */}
      <TextBox>
        <IntroText>HI, I AM</IntroText>
        <NameText>ALI HUZAIFA.</NameText>
        <DescText>
          I am a MERN-Stack Web Developer passionate about building accessible
          and user-friendly websites with performance and design in mind.
        </DescText>

        <ButtonRow>
          <a
            href="mailto:alihuziafagujjar@gmail.com"
            style={{ textDecoration: "none" }}
          >
            <ContactMe variant="outlined" color="inherit">
              Contact Me
            </ContactMe>
          </a>
          <Icons>
            <IconLink
              href="https://www.linkedin.com/in/huzaifagujjar678"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={LinkInLogo} alt="LinkedIn" />
            </IconLink>

            <IconLink
              href="https://github.com/huzaifagujjar678"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={GitHubLogo} alt="GitHub" />
            </IconLink>
          </Icons>
        </ButtonRow>
      </TextBox>

      {/* Right side */}
      <ImageBox>
        <Image src={Pic} alt="Profile" />
      </ImageBox>
    </HeroCont>
  );
}
