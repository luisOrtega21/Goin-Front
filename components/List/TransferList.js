import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Grid from '@material-ui/core/Grid';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import Checkbox from '@material-ui/core/Checkbox';
import Button from '@material-ui/core/Button';
import Paper from '@material-ui/core/Paper';

export default function TransferList(props) {
  //const [left, setLeft] = React.useState(props.itemsLeft);
  //const [right, setRight] = React.useState(props.itemsRight);

  const handleAllRight = () => {
    setRight(props.itemsRight.concat(props.itemsLeft));
    setLeft([]);
  };

  const handleCheckedLeft = () => {
    //setLeft(left.concat(rightChecked));

    //setRight(not(right, rightChecked));
    //setChecked(not(props.checked, rightChecked));
  };

  const handleAllLeft = () => {
    setLeft(props.itemsLeft.concat(props.itemsRight));
    setRight([]);
  };

  const customList = (items) => (
    <Paper className={props.paperClassName}>
      <List dense component="div" role="list">
        {items?.map((value, index) => {
          const labelId = `transfer-list-item-${value?.name}-label`;
          const exist = props.checked?.filter((item) => item.id == value.id);
          const isChecked = exist.length > 0 ? true: false; 

          return (
            <ListItem className="h-8 p-0 m-0" key={value} role="listitem" button onClick={props.handleToggle(value)}>
              <ListItemIcon>
                <Checkbox
                  checked={isChecked}
                  tabIndex={-1}
                  disableRipple
                  inputProps={{ 'aria-labelledby': labelId }}
                />
              </ListItemIcon>
              <ListItemText id={labelId} primary={`${value?.name}`} />
            </ListItem>
          );
        })}
        <ListItem />
      </List>
    </Paper>
  );

  return (
    <Grid
      container
      spacing={2}
      justifyContent="center"
      alignItems="center"
      className={props.containerGridClassName}
    >
      <Grid item className={props.leftGridClassName}>{customList(props.itemsLeft)}</Grid>
      <Grid item>
        <Grid container direction="column" alignItems="center">
          <Button
            variant="outlined"
            size="small"
            className={props.buttonClasses}
            onClick={props.handleCheckedRight}
            disabled={props.checked.length <= 0 || (props.itemsRight.filter((item) => props.checked.includes(item))).length > 0}
            aria-label="move selected right"
          >
            &gt;
          </Button>
          <Button
            variant="outlined"
            size="small"
            className={props.buttonClasses}
            onClick={props.handleCheckedLeft}
            disabled={props.checked.length <= 0 || (props.itemsLeft.filter((item) => props.checked.includes(item))).length > 0}
            aria-label="move selected left"
          >
            &lt;
          </Button>
        </Grid>
      </Grid>
      <Grid className={props.itemsRight?.length > 0 ? "block" : "hidden"} item>{customList(props.itemsRight)}</Grid>
    </Grid>
  );
}
