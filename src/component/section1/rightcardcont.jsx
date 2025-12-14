const Rightcardcont =(props)=>{
  return(
    <>
     <div className="absolute top-1 left-1 h-full w-full flex flex-col justify-between p-4">
    <h2 className="bg-white text-2xl h-14 w-14 rounded-full font-semibold flex justify-center items-center">{props.id+1}</h2>
   <div>
    <p className="text-white mb-11 leading-relaxed">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, sed fugiat! Recusandae sapiente error laboriosam dolorum obcaecati consequatur cumque debitis mollitia repellendus pariatur temporibus consectetur nostrum ratione, corrupti voluptas fuga.</p>
    <div className="p-3 flex justify-between">
      <button className="text-white bg-blue-600 p-2 text-2xl rounded-full">
        {props.tag}
      </button >
      <button className="text-2xl bg-blue-500 p-3 rounded-full"> ➡️</button>
     
    </div>
    </div>   
   
    </div>
    </>
  )
}
export default Rightcardcont