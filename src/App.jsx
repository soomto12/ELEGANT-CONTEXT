import CartcontextProvider from './store/context-store.jsx';

import Header from './components/Header.jsx';
import Shop from './components/Shop.jsx';


function App() {
 

  return (
    <>
 <CartcontextProvider>




      <Header
      
      />
      <Shop />
      </CartcontextProvider>
      
    </>
  
  );
}

export default App;
