import './App.css';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import Comp1 from './components/Comp1';
import Comp2 from './components/Comp2';
import Comp3 from './components/Comp3';
import Comp4 from './components/Comp4';

function App() {

  // var a = 10;
  // var b = 20;
  // var sum = a + b;

  // console.log("The sum of a and b is: " + sum);

  return (
    <div>
      <h1 className="text-center text-primary bg-dark">Component Demo</h1>
      <p className="text-center text-success">This is a simple React application to demonstrate components.</p>
      <hr/>
      <div className='row'>
        <div className='col-md-6'>
          <Comp1 />
        </div>
        <div className='col-md-6'>
          <Comp2 />
        </div>
        <div className='col-md-6'>
          <Comp3 />
        </div>
        <div className='col-md-6'>
          <Comp4 />
        </div>
      </div>
    </div>
  );
}

export default App;
