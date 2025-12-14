
import Leftc from "./leftc"
import Rightc from "./rightc"
const Pageone =(props)=>{

  return(
    <div className="bg-gray-100 h-[90vh] flex gap-10 px-18 py-4" >
      
   <Leftc/>
   <Rightc users={props.users} />
    </div>
  )
}
export default Pageone