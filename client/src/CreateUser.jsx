import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function CreateUser() {
    const [name, setName] = useState();
    const [email, setEmail] = useState();
    const [age, setAge] = useState();
    const navigate = useNavigate()

    const Submit = (e) => {
        e.preventDefault();
        axios.post("http://localhost:3001/creatUser", {name,email,age})
        .then(result => console.log(result))
        .catch(err => console.log(err))
        alert('Form submitted!');
        navigate('/')
    }
  return (
    <div className='d-flex vh-100 bg-primary justify-content align-items-center'>
    <div className='w-50 bg-white rounded p-3'>
        <form onSubmit={Submit}>
            <h2>ADD USER</h2>
            <div className='mb-2'>
                <label htmlFor=''>Name</label>
                <input type="text" placeholder='Enter the name' className='form-control'
                onChange={(e) => setName(e.target.value)}/>
            </div>
            <div className='mb-2'>
                <label htmlFor=''>Email</label>
                <input type="text" placeholder='Enter the Email' className='form-control'
                onChange={(e) => setEmail(e.target.value)}/>
            </div>
            <div className='mb-2'>
                <label htmlFor=''>Age</label>
                <input type="text" placeholder='Enter the Age' className='form-control'
                onChange={(e) => setAge(e.target.value)}/>
            </div>
            <div className='mb-2'>
                <button className='btn btn-success'>submit</button>
            </div>
        </form>
    </div>
    
    </div>
  )
}

export default CreateUser