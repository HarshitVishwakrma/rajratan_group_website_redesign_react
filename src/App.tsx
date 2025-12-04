import Hero from './components/Hero';
import Timeline from './components/Timeline';
import GroupCompanies from './components/GroupCompanies';
import KeyPersonnel from './components/KeyPersonnel';
import Events from './components/Events';
import CompanyUpdates from './components/CompanyUpdates';
import Newsroom from './components/Newsroom';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Timeline />
      <GroupCompanies />
      <KeyPersonnel />
      <Events />
      <CompanyUpdates />
      <Newsroom />
      <Footer />
    </div>
  );
}

export default App;
