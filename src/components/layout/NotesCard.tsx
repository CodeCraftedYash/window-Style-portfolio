import type { Dispatch, SetStateAction } from "react";
import { CgClose } from "react-icons/cg";

type CreateNotes = {
  id: number;
  title: string;
  body: string;
};

type Props = {
  collection: CreateNotes;
  setNoteFlag: Dispatch<SetStateAction<boolean>>;
  handleDelete: (id:number) => void;
  dl:string;
};
const NotesCard = ({collection,setNoteFlag,handleDelete,dl }: Props) => {

  return (
    <div
      className="w-full h-full bg-[#99EAFB] p-5 shadow-[inset_1px_1px_1px_#000] flex flex-col gap-5 border-2 border-violet-900 select-none"
      style={{ boxShadow: "2px 2px black" }}
    >
      <div className="bg-[#F0D1F1] w-full h-fit py-1 border-3 border-violet-900 flex items-center justify-center overflow-hidden">
        {collection.title}
      </div>
      <div className="bg-white w-full grow p-4 overflow-y-scroll border-3 border-violet-900">
        {collection.body}
      </div>
      <div>
        <div className="w-fit absolute bottom-2 left-4">
      <button
        className=" bg-[#c0c0c0] hover:scale-85 hover:cursor-pointer text-black font-mono px-2 py-1 select-none outline-none h-1/2
          shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#0a0a0a,inset_-2px_-2px_0px_#808080]
          active:shadow-[inset_1px_1px_0px_#0a0a0a,inset_2px_2px_0px_#808080,inset_-1px_-1px_0px_#fff]
          active:pt-[5px] active:pb-[3px] active:pl-[12px] active:pr-[9px] scale-90 text-[10px]"
        onClick={() => {handleDelete(collection.id)}}
      >
        {dl}
      </button>
      </div>
      </div>
      <div className="w-fit absolute top-2 right-2">
      <button
        className=" bg-[#c0c0c0] hover:scale-85 hover:cursor-pointer text-black font-mono px-2 py-1 select-none outline-none h-1/2
          shadow-[inset_1px_1px_0px_#fff,inset_-1px_-1px_0px_#0a0a0a,inset_-2px_-2px_0px_#808080]
          active:shadow-[inset_1px_1px_0px_#0a0a0a,inset_2px_2px_0px_#808080,inset_-1px_-1px_0px_#fff]
          active:pt-[5px] active:pb-[3px] active:pl-[12px] active:pr-[9px] scale-90 text-[10px]"
        onClick={() => {setNoteFlag(false)}}
      >
        <CgClose />
      </button>
      </div>
    </div>
  );
};

export default NotesCard;
