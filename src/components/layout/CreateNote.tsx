import { useState, type Dispatch, type SetStateAction } from "react";
import notepad from "../../assets/notepad.png";
import { CgClose } from "react-icons/cg";

type CreateNotes = {
  id:number;
  title:string;
  body:string;
}

type Props = {
    setFlag: Dispatch<SetStateAction<boolean>>;
    setCollection:Dispatch<SetStateAction<CreateNotes[]>>;
}
const CreateNote = ({setFlag,setCollection}:Props) => {
  const [title, setTitle] = useState("Untitled - Notepad");
  const [body,setBody] = useState("");

  const handleSave = () => {
    if(!body) return;
    const newCollection:CreateNotes = {
        id: Date.now(),
        title:title,
        body:body
    };
    setCollection( prev => [...prev, newCollection])
    setFlag(false);
  }

  return (
    <div className="w-full h-full p-2 text-[10px]">
      <div className="flex bg-[#0000A8] border items-center px-1 border-white border-b-0">
        <img src={notepad} alt="notepad" className="w-8" />
        <input
          type="text"
          className=" w-full p-0.5 text-white outline-0"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
        />
        <button
            className=" bg-[#c0c0c0] hover:scale-85 hover:cursor-pointer text-black font-mono px-2 py-1 select-none outline-none h-1/2
  shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#0a0a0a,inset_-2px_-2px_0px_#808080]
  active:shadow-[inset_1px_1px_0px_#0a0a0a,inset_2px_2px_0px_#808080,inset_-1px_-1px_0px_#fff]
  active:pt-[5px] active:pb-[3px] active:pl-[12px] active:pr-[9px] scale-90 text-[10px]"
          onClick={()=>setFlag(false)}
          >
            <CgClose />
          </button>
      </div>
      <div className="h-[85%] bg-(--old-gray) flex flex-col items-center">
        <textarea
          contentEditable
          className="bg-(--old-gray) outline-0 text-[12px] w-full p-0.5 px-2  text-black border-white grow tracking-wide leading-7"
          placeholder="write body"
          onChange={(e)=>setBody(e.target.value)}
        />
        <div className="w-full flex justify-center py-2">
          <button
            className=" bg-[#c0c0c0] hover:scale-95 hover:cursor-pointer text-black font-mono text-sm px-4 py-1 select-none outline-none
  shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#0a0a0a,inset_-2px_-2px_0px_#808080]
  active:shadow-[inset_1px_1px_0px_#0a0a0a,inset_2px_2px_0px_#808080,inset_-1px_-1px_0px_#fff]
  active:pt-[5px] active:pb-[3px] active:pl-[5px] active:pr-[3px] text-[11px]"
          onClick={handleSave}
          >
            ok
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateNote;
