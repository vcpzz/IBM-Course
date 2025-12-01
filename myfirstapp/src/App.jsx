function App(props) {
  const currDate = new Date;

    return (
        <div>
      <h1>Deus é a paz</h1>
      <h2> the time now is {currDate.toLocaleDateString()}.</h2>
 </div> );
}

export default App;