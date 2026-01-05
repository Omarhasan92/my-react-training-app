
import './App.css'
import Clicker from './components/Clicker';
import Counter from './components/Counter'
import Dashboard from './components/Dashboard';
import Greeting from './components/Greeting'
import Header from './components/Header'
import Inputer from './components/Inputer';
import Notification from './components/Notification';
import Tiriye from './components/Tijaabo';
import Salaam from './components/WelcomeMessage';


function App ()
{
 
  return (
    <div>
      <Header />
      <Dashboard isLoggedIn = "true"/>
      <Clicker />
      <Greeting name="Omar" surname="Hasan" age="33" newName="Ali" />
      <Salaam isLoggedIn="true" />
      <Counter />
      <Tiriye />
      <Inputer />
      <Notification hasNewMessage={true}/>
    </div>
  );
}


export default App
