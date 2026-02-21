import { Card, Container } from "react-bootstrap";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

// Change this to your name to test conditional rendering
const firstName = "Alex"; 
// const firstName = "";   // Try empty to see “Hello, there!”

function App() {
  return (
    <Container
      className="d-flex flex-column align-items-center justify-content-center"
      style={{ minHeight: "100vh", background: "linear-gradient(to right, #74ebd5, #ACB6E5)" }}
    >
      <Card
        style={{
          width: "22rem",
          borderRadius: "20px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
          padding: "15px"
        }}
      >
        <Image />
        <Card.Body className="text-center">
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      {/* Greeting Section */}
      <div className="mt-4 text-center">
        <h3 style={{ color: "#2c3e50" }}>
          {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
        </h3>

        {firstName && (
          <img
            src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
            alt="profile"
            style={{
              width: "80px",
              marginTop: "10px",
              borderRadius: "50%",
              border: "3px solid white"
            }}
          />
        )}
      </div>
    </Container>
  );
}

export default App;