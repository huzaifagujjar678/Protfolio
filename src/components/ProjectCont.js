import {
  Box,
  Divider,
  styled,
  Typography
} from "@mui/material";
import GitHubLogo from "../assets/github.svg";

import BackendImg from "../Project Image/Backend.jpeg";
import BookHeaven from '../Project Image/BookHeaven.jpg'
import BookStore from '../Project Image/BookStore.jpg';
import iNoteBook from '../Project Image/iNoteBook.jpg';
import NewsApp from '../Project Image/NewApp.jpg';
import PureQuran from '../Project Image/Pure Quran .jpg'
import Chatify from '../Project Image/catefiy.jpg'

// ==== Project Data ====
const projects = [
  {
    Namec: "1 - PureQuran",
    title: "Pure Quran – A Frontend-Only Quran Web App Built with React.js",
    description:
      "A clean and responsive Quran web application built using React.js. It features a user-friendly interface to explore Quranic verses. This project focuses purely on the frontend, with no backend integration.",
    image: PureQuran,
    githubLink:
      "https://github.com/huzaifagujjar678/QuranAcadamy",
  },
  {
    Namec: "2 - News Monkey",
    title: "News Monkey – A React App Fetching Live News via External API",
    description:
      "A modern news application built with React.js that consumes an external news API to display the latest headlines by category. The project focuses on the frontend only, using dynamic routing and state management.",
    image: NewsApp,
    githubLink:
      "https://github.com/huzaifagujjar678/NewsMonkey",
  },
  {
    Namec: "3 - MERN Auth Backend",
    title: "MERN Auth Backend – Secure & Scalable Authentication System",
    description:
      "A fully functional backend built using MongoDB, Express.js, and Node.js with JWT-based authentication. Features include user registration, login, email verification, password reset, and secure error handling, making it suitable for any full-stack application.",
    image: BackendImg,
    githubLink:
      "https://github.com/huzaifagujjar678/MERN-AUTH-BACKEND-Rough",
  },
  {
    Namec: "4 - iNoteBook",
    title: "iNoteBook – Basic Note-Taking Full-Stack App",
    description:
      "A beginner-level full-stack note-taking application with CRUD functionality. Allows users to add, edit, and delete notes without user authentication. Built using the MERN stack.",
    image: iNoteBook,
    githubLink:
      "https://github.com/huzaifagujjar678/iNoteBook-Tailwind",
  },
  {
    Namec: "5 - BookStore",
    title: "BookStore – Full-Stack App with User-Specific Notes",
    description:
      "A MERN stack full-stack application with user authentication via JWT. Users can log in, and all notes are securely separated and stored by user. Implements full CRUD functionality.",
    image: BookStore,
    githubLink:
      "https://github.com/huzaifagujjar678/BookStore",
  },
  {
    Namec: "6 - BookHeaven",
    title: "BookHeaven – Full-Stack App with Admin Panel & Auth",
    description:
      "A scalable MERN full-stack application featuring both an admin panel and user authentication using JWT. Admin can manage users, while each user has access to their personal notes and data.",
    image: BookHeaven,
    githubLink:
      "https://github.com/huzaifagujjar678/Book_Heaven_With_Admin_Panel",
  },
  {
    Namec: "7 - Chatify",
    title: "Chatify – Real-Time Chat App Using Socket.IO",
    description:
      "A real-time chat application inspired by YouTube live chat. Built using React.js and Socket.IO, users can join the chat by entering a name and instantly send and receive messages across all clients.",
    image: Chatify,
    githubLink:
      "https://github.com/huzaifagujjar678/CHAT-App-simple-Group-chat-",
  },
];

// ==== Styled Components ====

const ProjectWrapper = styled(Box)`
  border-bottom: 3px solid #2a2a2a;
  padding-bottom: 3rem;
  margin-bottom: 3rem;
`;


const ProjectTitle = styled(Typography)`
  font-size: 38px;
  font-weight: bold;
color: #f4f4f4;
  text-align: center;
  margin-bottom: 1.5rem;
  font-family: "Bebas Neue", sans-serif;
  letter-spacing: 1.5px;
  text-decoration : underline;
    text-underline-offset: 6px;

`;

const HeroCont = styled(Box)`
  max-width: 95%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #0a0a0a;
  gap: 3rem;

  @media (max-width: 1176px) {
    flex-direction: column;
    padding: 2rem 0;
  }
`;

const LeftBox = styled(Box)`
  width: 50%;
  height : 430px;
  background-color: #1b1b1b;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 1176px) {
    width: 90%;
  }
`;

const Image = styled("img")`
  height: 85%;
  width: 85%;
  object-fit: cover;
  border-radius: 16px;
  border: 8px solid #000;

  @media (max-width: 1176px) {
    height: auto;
    width: 100%;
  }
`;

const RightBox = styled(Box)`
  width: 50%;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 1176px) {
    width: 90%;
    padding: 2rem;
    text-align: center;
    align-items: center;
  }
`;

const IntroText = styled(Typography)`
  font-family: sans-serif;
  font-size: 23px;
  font-weight: 500;
  letter-spacing: 1.2px;
  color: #e0e0e0;
  text-align: left;

  @media (max-width: 1176px) {
    text-align: center;
  }
`;

const DescText = styled(Typography)`
  font-size: 14px;
  color: #c0c0c0;
  letter-spacing: 1px;
  margin-top: 1.5rem;
  line-height: 1.8;
  text-align: left;

  @media (max-width: 1176px) {
    text-align: center;
  }
`;

const GitHubText = styled(Typography)`
  color: #d3e97a;
  font-size: 15px;
  font-weight: 600;
  margin-top: 1.5rem;
`;

const Underline = styled("div")`
  width: 160px;
  height: 2px;
  background-color: #d3e97a;
  margin-top: 6px;
`;

const ButtonRow = styled(Box)`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1.5rem;

  @media (max-width: 1176px) {
    justify-content: center;
  }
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

const SameLine = styled(Box)`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 1.5rem;
  text-align: left;
  width: 100%;

  @media (max-width: 1176px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
`;

// ==== Component ====

export default function ProjectCont() {
  return (
    <>
      {projects.map((project, index) => (
        <ProjectWrapper key={index}>
          {/* Project Heading */}
          <ProjectTitle>{project.Namec}</ProjectTitle>

          <HeroCont>
            {/* Left - Image */}
            <LeftBox>
              <Image src={project.image} alt="Project" />
            </LeftBox>

            {/* Right - Text and Links */}
            <RightBox>
              <IntroText>{project.title}</IntroText>

              <Divider sx={{ my: 2, backgroundColor: "#333", width: "100%" }} />

              <DescText>{project.description}</DescText>

              <Divider sx={{ my: 2, backgroundColor: "#333", width: "100%" }} />

              <SameLine>
                <Box>
                  <GitHubText>See project on GitHub</GitHubText>
                  <Underline />
                </Box>

                <ButtonRow>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Links>
                      <img src={GitHubLogo} alt="GitHub" />
                    </Links>
                  </a>
                </ButtonRow>
              </SameLine>
            </RightBox>
          </HeroCont>
        </ProjectWrapper>
      ))}
    </>
  );
}
