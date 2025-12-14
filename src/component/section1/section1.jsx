
import Navbar from "./navbar"
import Pageone from "./pageone"
const Section1 =(props)=>{

  return(
    <>
   <div className="h-screen w-full ">
<Navbar/>
<Pageone users={props.user}/>
   </div>
    </>
  )
}
export default Section1