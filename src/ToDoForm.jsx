import { useState } from "react";
import ListItem from '@mui/material/ListItem'
import TextField from '@mui/material/TextField'
import Create from '@mui/icons-material/Create'
import {InputAdornment, IconButton} from '@mui/material'

export default function ToDoForm({addTodo}){
    const [value, setValue]=useState("")
    const handleChange=(evt)=>{
        setValue(evt.target.value)
    }
    const handleSubmit=(evt)=>{
        evt.preventDefault()
        if(value.length!==0){
            addTodo(value)
            setValue("")
        }
    }
    return (
        <ListItem>
            <form onSubmit={handleSubmit}>
            <TextField id="outlined-basic" label="Add Todo" variant="outlined" onChange={handleChange} value={value} InputProps={{
                endAdornment:(
                    <InputAdornment position="end">
                        <IconButton aria-label="create todo" edge="end" type="submit">
                            <Create/>
                        </IconButton>
                    </InputAdornment>
                )
            }}/>
            </form>
        </ListItem>
    )
}