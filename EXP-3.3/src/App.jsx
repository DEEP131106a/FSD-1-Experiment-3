import React from 'react';
import './App.css';
import Person from './classes/Person';
import Student from './classes/Student';
import Teacher from './classes/Teacher';
import Card from './components/Card';

function App() {
  const alex = new Person('Alex Johnson', 30);
  const emma = new Student('Emma Watson', 20, 'Computer Science');
  const drJames = new Teacher('Dr. James Wilson', 45, 'Mathematics');

  return (
    <div className="app-container">
      <h1 className="title">Person Class Hierarchy</h1>
      <div className="card-container">
        <Card person={alex} />
        <Card person={emma} />
        <Card person={drJames} />
      </div>
    </div>
  );
}

export default App;
