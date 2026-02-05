import React from 'react';
import './Card.css';
import Person from '../classes/Person';
import Student from '../classes/Student';
import Teacher from '../classes/Teacher';

const Card = ({ person }) => {
    let role = 'Person';
    let additionalInfo = null;

    if (person instanceof Teacher) {
        role = 'Teacher';
        additionalInfo = <p><strong>Teaching:</strong> {person.subject}</p>;
    } else if (person instanceof Student) {
        role = 'Student';
        additionalInfo = <p><strong>Major:</strong> {person.major}</p>;
    }

    return (
        <div className="card">
            <h2>{person.name} ({role})</h2>
            <p><strong>Age:</strong> {person.age}</p>
            <p><em>{person.introduce()}</em></p>
            {additionalInfo}
        </div>
    );
};

export default Card;
