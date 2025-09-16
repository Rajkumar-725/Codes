import { Typewriter } from "react-simple-typewriter";
function Read() {
  return (
    <h1>
      <Typewriter
        words={["Raj Kumar", "Sourabh kumar", "Gaurav Kumar"]}
        loop={true}
        cursor={true}
        cursorStyle="|"
        cursorColor="red"

        typeSpeed={40}
        delay={2000}
        delaySpeed={4000} //speed before deleting

      />

      This project is developed by&nbsp;

    </h1>

  )
}
export default Read;
