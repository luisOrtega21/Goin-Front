import React,{useState} from 'react'
import { BlockPicker } from 'react-color';



const InputColorPicker=(props)=>{

const [displayColorPicker,setDisplayColorPicker]=useState(false)
const handleClick=()=>{
    setDisplayColorPicker(!displayColorPicker)
}
const handleClose=()=>{
    setDisplayColorPicker(false)
}
    return (<label className={props.labelClassName} >
        <p className={props.textClassName}>{props.labelText}</p>
        <div>
        <div className={`${props.swatch} cursor-pointer`} onClick={ handleClick}>
          <div className=' h-8 border rounded' style={{background:props.color}} />
        </div>
        {displayColorPicker ? <div className={props.popOver}>
          <div  className={props.cover} onClick={handleClose }/>
          <BlockPicker color={props.color} onChange={ props.onChange } styles={{backgroundColor:'#fff'}}/>
        </div> : null }

      </div>
        
        </label>)
}
export default InputColorPicker