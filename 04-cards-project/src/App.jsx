import Card from "./components/Card";

const App = () => {
  const arrObj = [
    {
      image: "src/assets/img1.jpg",
      title: "Art School Australia",
      content:
        "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt 1",
      button: "More1",
    },
    {
      image: "src/assets/img2.jpg",
      title: "English in Argentina",
      content:
        "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt 2",
      button: "More2",
    },
    {
      image: "src/assets/img3.jpg",
      title: "Engineering",
      content:
        "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt 3",
      button: "More3",
    }
  ];

  return (
    <>
      <section id="meet">
        <div class="container">
          <div class="row">
            <div class="intro">
              <h1>Meet some of our partners!</h1>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            <div class="partners">
              {arrObj.map(function (object, idx) {
                return (
                  <Card key={idx}
                    img={object.image}
                    heading={object.title}
                    para={object.content}
                    link={object.button}
                  />
                );
              })}
            </div>
            
          </div>
        </div>
      </section>
    </>
  );
};

export default App;

/* 
Why key matters:

1. Avoids console warnings: Without a key, React prints a warning in the browser console (Each child in a list should have a unique "key" prop).

2. Efficient updates: React uses key to track which specific items were added, changed, or removed instead of re-rendering the entire list.

3. Prevents state bugs: If your cards later have interactive state (like a "Save" button or toggle) and the list gets filtered, sorted, or modified, missing keys can cause state to attach to the wrong item.
*/