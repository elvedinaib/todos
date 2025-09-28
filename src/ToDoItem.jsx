import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';

export default function ToDoItem({todo, remove, toggle}){
    const labelId=`checkbox-list-label-${todo.id}`
    return (
        <ListItem
                  secondaryAction={
                    <IconButton edge="end" aria-label="delete" onClick={()=> remove(todo.id)}>
                      <DeleteIcon />
                    </IconButton>
                  }
                disablePadding >
                    <ListItemButton role={undefined} dense>
                        <ListItemIcon>
                            <Checkbox
                            edge="start"
                            checked={todo.completed}
                            tabIndex={-1}
                            disableRipple
                            inputProps={{ 'aria-labelledby': labelId }}
                            onChange={()=> toggle(todo.id)}
                            />
                        </ListItemIcon>
                        <ListItemText id={labelId} primary={todo.text} />
                    </ListItemButton>
                </ListItem>
    )
}