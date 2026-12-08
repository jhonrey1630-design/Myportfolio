import { Link } from "react-router-dom";

function Home (){
  return (

    <main>
      <p>Good Day, I am</p>
      <h1>Jhon Rey Divinagracia</h1>
      <h2>from CTU-Danao Campus</h2>

       <p>
            I am a BSIT student who is still getting the hang of writing code. Even when
            it gets challenging, I enjoy problem-solving and I'm always willing to learn
            and improve.
        </p>

      <Link to = "/projects"> View my Recent Projects </Link>
    </main>
  );
}

export default Home;