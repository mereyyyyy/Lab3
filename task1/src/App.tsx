import StepCounter from './StepCounter';

function App() {
  return (
    <div>
      <StepCounter initialValue={0} step={1} />
      <StepCounter initialValue={10} step={5} />
    </div>
  );
}

export default App;