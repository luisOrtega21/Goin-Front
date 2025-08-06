
const ImageHorizontalForm=(props)=>{
   
    return <div className={props.imgContainer}><img src={props.src} width={props.width?props.width:200} height={props.height?props.height:200} className={props.className}></img></div>
}
export default ImageHorizontalForm