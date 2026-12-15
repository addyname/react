
import Card from "./components/Card";

const App = () => {
  return (
    <>
      <div className="card-container">
        <Card img='src/assets/cat-img.jpg' name='Adnan Ahmad' age={25} button='Call to Adnan'/>
        <Card img='src/assets/butterfly-img.jpg' name='Seemab Akhtar' age={28} button='Call to Seemab'/>
        <Card img='src/assets/bird-img.jpg' name='Taha Mubasshir' age={21} button='Call to Taha'/>
      </div>
      
    </>
  );
};

export default App