
import "./App.css";
import { UseCart } from "./components/contextApi/context";
import Orderconfirmation from "./components/orderconfirmation";
import Home from "./home";

function App() {
  const { orderConfirmed } = UseCart();

  return (
    <div className="relative">
      {orderConfirmed && <Orderconfirmation />}
      <Home/>

    
      
    
    </div>
  );
}

export default App;
