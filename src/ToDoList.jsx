import {Box, Typography, List} from '@mui/material';
import ToDoForm from './ToDoForm'
import ToDoItem from './ToDoItem'
import { useState, useEffect } from 'react';

function getInitialData(){
    const data=JSON.parse(localStorage.getItem('todos'))
    if(!data) return []
    return data
}

export default function ToDoList(){
    const [todos, setTodos]=useState(getInitialData)
    useEffect(()=>{
        localStorage.setItem('todos', JSON.stringify(todos))
    }, [todos])
    const removeTodo=(id)=>{
        setTodos((oldTodos)=>{
            return oldTodos.filter((todo)=> todo.id!==id)
        }) 
    }
    const toggleTodo=(id)=>{
        setTodos((oldTodos)=>{
            return oldTodos.map((todo)=>{
                if(todo.id===id) return {...todo, completed: !todo.completed}
                return todo
            })
        })
    }
    const addTodo=(item)=>{
        setTodos((oldTodos)=>{
            return [...oldTodos, {text: item, id: crypto.randomUUID(), completed: false}]
        })
    }
    return (
        <Box sx={{display:"flex", justifyContent:"center", flexDirection:"column", alignItems:"center", m:3}}>
            <Typography variant='h2' component="h1" sx={{flexGrow:1}}>Todos</Typography>
            <List sx={{width:"100%", maxWidth:360, bgcolor:'background.paper'}}>
                {todos.map((todo, index)=>(
                    <ToDoItem todo={todo} key={index} remove={removeTodo} toggle={toggleTodo}/>
                ))}
                <ToDoForm addTodo={addTodo}/>
            </List>
        </Box>
    )
}