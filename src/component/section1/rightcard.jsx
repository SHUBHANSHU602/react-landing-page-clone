import Rightcardcont from "./rightcardcont"
const Rightcard =(props)=>{
  return(
    <div className=" overflow-hidden relative h-full w-80 rounded-4xl">
    <img src= {props.img}className="h-full object-cover w-full"  alt="" />
   <Rightcardcont tag={props.tag} id={props.id}/>
   
    </div>

  )
}
export default Rightcard