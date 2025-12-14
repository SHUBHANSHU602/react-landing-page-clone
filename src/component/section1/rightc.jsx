import Rightcard from "./rightcard"
const Rightc =(props)=>{

  return(
    <div className=" h-full w-3/4 p-6 flex flex-nowrap shrink-0 overflow-x-auto gap-5">
{props.users.map(function(elem ,idx){
  return <Rightcard  key={idx} id={idx} img={elem.img} tag={elem.tag} />
})}
    </div>
  )
}
export default Rightc