import { useState } from 'react'
import styled  from "styled-components";
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

const Page = styled.div`
  min-height: 100vh;
  background-color: #b2d4f5;
  padding: 40px;
  font-family: cursive;
  color:black;
`;

const Page1 = styled.div`
  min-height: 100vh;
  background-color: #7fbffe;
  padding: 40px;
  font-family: cursive;
  color:black;
`;
const mybutton = styled.button`
  min-height: 100vh;
  background-color: #7fbffe;
  padding: 40px;
  font-family: Arial, sans-serif;
  color:black;
  background-color:red;
`;
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Page>
      <h1>This id a styled component page-for div with special styles</h1>
                    <button className="btn btn-primary">Primary</button>
                    <button className="btn btn-secondary">Secondary</button>
                    <button className="btn btn-success">Success</button>
                    <button className="btn btn-danger">Danger</button>
                    <button className="btn btn-warning">Warning</button>
                    <button className="btn btn-info">Info</button>
                   
     </Page>

     <br></br>

     <Page1>
      <h1>This id a styled component page1-for div with special styles</h1>
                    <button className="btn btn-light">Light</button>
                    <button className="btn btn-dark">Dark</button>

                    <button className="btn btn-outline-primary">Primary</button>
                    <button className="btn btn-outline-success">Success</button>
                    <button className="btn btn-outline-danger">Danger</button>
     </Page1>
     <button >click me</button>
    </>
  )
}

export default App
