import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import Hero from './Hero';
import TaskBoard from './task/TaskBoard';

const App = () => {
    return (
        <div className="bg-[#191D26] text-white">
        <Navbar />
        <main className='pt-10'></main>
            <Hero />
        <TaskBoard />
            <Footer />
        </div>
    );
};

export default App;
