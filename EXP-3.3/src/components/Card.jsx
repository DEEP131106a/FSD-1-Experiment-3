import React from 'react';
import './Card.css';
import Person from '../classes/Person';
import Student from '../classes/Student';
import Teacher from '../classes/Teacher';

const Card = ({ person }) => {
    let role = 'Person';
    let roleClass = 'role-person';
    let additionalInfo = null;

    if (person instanceof Teacher) {
        role = 'Teacher';
        roleClass = 'role-teacher';
        additionalInfo = <p><strong>Teaching:</strong> {person.subject}</p>;
    } else if (person instanceof Student) {
        role = 'Student';
        roleClass = 'role-student';
        additionalInfo = <p><strong>Major:</strong> {person.major}</p>;
    }

    return (
        <div className="card">
            <span className={`card-role ${roleClass}`}>{role}</span>
            <h2>{person.name}</h2>
            <p><strong>Age:</strong> {person.age}</p>
            {additionalInfo}
            <div className="card-intro">
                <p><em>"{person.introduce()}"</em></p>
            </div>
        </div>
    );
};

export default Card;
