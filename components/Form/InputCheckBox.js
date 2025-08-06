
import Checkbox from '@mui/material/Checkbox';

export default function ControlledCheckbox(props) {


  return (
      <div className={props.inputContainerClassName}>


     
      <label className={props.labelClassName}>
          {props.labelText}
 <Checkbox

        name={props.name}
      checked={props.checked}
      onChange={props.onChange}
      inputProps={{ 'aria-label': 'controlled' }}
    />
      </label>
      </div>
   
  );
}