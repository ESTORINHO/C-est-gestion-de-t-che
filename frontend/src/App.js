import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useTasks } from './hooks/useTasks';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import AddTask from './pages/AddTask';
import EditTask from './pages/EditTask';
import Stats from './pages/Stats';
import Categories from './pages/Categories';
import Calendar from './pages/Calendar';
import Focus from './pages/Focus';
import Achievements from './pages/Achievements';
import About from './pages/About';

function App() {
  const { tasks, addTask, updateTask, deleteTask, toggleTask, stats } = useTasks();

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route 
              path="/" 
              element={
                <Dashboard 
                  tasks={tasks}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                  stats={stats}
                />
              } 
            />
            <Route 
              path="/add" 
              element={<AddTask onAddTask={addTask} />} 
            />
            <Route 
              path="/edit/:id" 
              element={
                <EditTask 
                  tasks={tasks}
                  onUpdateTask={updateTask}
                />
              } 
            />
            <Route 
              path="/stats" 
              element={<Stats tasks={tasks} stats={stats} />} 
            />
            <Route 
              path="/categories" 
              element={<Categories tasks={tasks} stats={stats} />} 
            />
            <Route 
              path="/calendar" 
              element={<Calendar tasks={tasks} />} 
            />
            <Route 
              path="/focus" 
              element={<Focus tasks={tasks} onToggle={toggleTask} />} 
            />
            <Route 
              path="/achievements" 
              element={<Achievements tasks={tasks} stats={stats} />} 
            />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;