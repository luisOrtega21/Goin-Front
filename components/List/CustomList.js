import react from 'react'
import { useState, UseEffect } from 'react'
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import InboxIcon from '@material-ui/icons/Inbox';
import Checkbox from '@material-ui/core/Checkbox';

export default function CustomList (props) {
    if(props.addCheckbox){
        return (
            <div className={props.classes}>
                <div>
                    <h3>{props.listTitle}</h3>
                </div>
                <List component="nav" aria-label="main mailbox folders">
                    {
                        props.items?.sort((a, b) => a.order - b.order).map( (item)  => (
                            <ListItem alignItems="flex-start">
                                <ListItemIcon>
                                    <Checkbox
                                    />
                                </ListItemIcon>
                                <ListItemText   primary={item.value} 
                                                secondary={item.secondaryValue} />
                            </ListItem>
                    ))} 
                </List>
            </div>
        )
    }
    else {
        return (
            <div className={props.classes}>
                <List component="nav" aria-label="main mailbox folders">
                    {props.items?.sort((a, b) => a.order - b.order).map( (item)  => (
                            <ListItem alignItems="flex-start">
                                <ListItemText   primary={item.name}
                                                secondary={item.secondaryValue} />
                            </ListItem>
                    ))} 
                </List>
            </div>
        )
    }
}