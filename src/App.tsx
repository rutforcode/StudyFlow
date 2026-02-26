
import { Outlet } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import './App.css';

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-content">
        <Outlet />
      </main>
    </div>
  );
}

export default App;
