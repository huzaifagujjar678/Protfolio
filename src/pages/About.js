import Navbar from '../components/Navbar'
import Rough from '../components/AboutCont'
import {Box, styled } from '@mui/material'
const Cont = styled(Box)`
  height: 100vh;
    background-color: #0A0A0A;

  @media (max-width: 1176px) {
    height: 190vh;
  }
      @media (max-width: 430px) {
    height: 210vh;
  }
`;

export default function About() {
  return (
    <Cont>
      <Navbar/>
      <Rough/>
    </Cont>
  )
}
