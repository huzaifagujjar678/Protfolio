import Navbar from "../components/Navbar";
import Container from "../components/Container";
import { Box, styled } from "@mui/material";

const Cont = styled(Box)`
  height: 100vh;

  @media (max-width: 1176px) {
    height: 190vh;
  }
`;


export default function Home() {
  return (
    <Cont>
      <Navbar />
      <Container />
    </Cont>
  );
}
