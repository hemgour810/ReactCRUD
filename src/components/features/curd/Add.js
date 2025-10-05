import React, { useState } from 'react'
import {Button, Form} from 'react-bootstrap'
import "bootstrap/dist/css/bootstrap.min.css";
import Employees from './Employees'
import {v4 as uuid} from 'uuid';
import {Link, useNavigate} from 'react-router-dom'

const Add = () => {

    const [name, setName] =useState('');
    const [age, setAge] =useState('');

    let history= useNavigate();

    const handleSubmit = (e) =>{
        e.preventDefault();

        const ids = uuid();
        const uniqueId = ids.slice(0,8);

        let a = name,
         b = age;

         Employees.push({id: uniqueId, Name: a, Age: b})

         history('/crudRoutes');
         if (!name || !age) {
            alert('Name and Age are required');
            return;
        }
    }
    
  return (
    <>
    <h2>Hello</h2>
    <Form className='d-grid gap-2' style={{margin: "15rem"}}>
    <Form.Group className='mb-3' controlId='formName'>
        <Form.Control type='text'  placeholder='Eter your name' onChange={(e) => setName(e.target.value)} required >
        </Form.Control>
    </Form.Group>
    <Form.Group className='mb-3' controlId='formAge'>
        <Form.Control type='number' placeholder='Eter your age' onChange={(e)=> setAge(e.target.value)} required >
        </Form.Control>
    </Form.Group>    
    
    <Button onClick={(e) => handleSubmit(e)} type='submit'>Submit</Button>
    </Form> 
    </>
  )
}

export default Add