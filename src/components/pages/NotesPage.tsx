//this page is going to be a simple todo app where a user can create some sort of text notes, update or delete them. There is no need of db or local storage , they should dissapear after leaving the site
//there will be a plus symbol to create a new note after clicking it a small interface will pop up where the user can type there message
// after saving it the message will be displayed like an icon and when they are clicked the same interface will appear with option to edit or delete , but initially for viewing

import { IoMdCreate } from "react-icons/io";
import type { Translation } from "../../types/translation";
import { useState } from "react";
import CreateNote from "../layout/CreateNote";
import NotesCard from "../layout/NotesCard";

type props = {
  t: Translation;
};

type CreateNotes = {
  id: number;
  title: string;
  body: string;
};

const NotesPage = ({t}: props) => {
  const [flag, setFlag] = useState(false);
  const [noteFlag, setNoteFlag] = useState(false);
  const [collection, setCollection] = useState<CreateNotes[]>([]);
  const [selectedNote, setSelectedNote] = useState<CreateNotes | null>(null);
  const NotesIcon = ({ title }: { title: string }) => {
    return (
      <div className="flex flex-col w-20 items-center justify-center text-center bg-[] text-white hover:cursor-pointer hover:scale-105">
        <span className="text-[24px]">📁</span>
        <span className="h-16 w-full text-wrap overflow-x-hidden truncate leading-5">
          {title}
        </span>
      </div>
    );
  };
const handleDelete = (id: number) => {
  setCollection(prev =>
    prev.filter(note => note.id !== id)
  );

  setNoteFlag(false);
};
  return (
    <div className="h-full min-h-110 flex flex-col select-none">
      <div className="flex w-fit mx-auto items-center justify-between h-8 gap-5">
        <div
          className="noteSq w-6 aspect-square h-3 sm:h-4 bg-(--notes-header-box)"
          style={{
            boxShadow: "1px -1px 0px 1px var(--notes-header-box-shadow)",
          }}
        ></div>
        <div
          className="noteSq w-26 sm:w-36 h-3 sm:h-4 bg-(--notes-header-box) "
          style={{
            boxShadow: "1px -1px 0px 1px var(--notes-header-box-shadow)",
          }}
        ></div>
        <div className="whitespace-nowrap text-(--text-main) font-semibold text-[10px] sm:text-[12px]">
          {t.notesTitle}
        </div>
        <div
          className="noteSq w-26 sm:w-36 h-3 sm:h-4 bg-(--notes-header-box) "
          style={{
            boxShadow: "1px -1px 0px 1px var(--notes-header-box-shadow)",
          }}
        ></div>
        <div
          className="noteSq w-6 aspect-square h-3 sm:h-4 bg-(--notes-header-box)  "
          style={{
            boxShadow: "1px -1px 0px 1px var(--notes-header-box-shadow)",
          }}
        ></div>
      </div>
      <div className="border relative grow bg-[#00D3FE] gradiant-note flex flex-wrap items-start justify-start gap-5 p-4 pt-4 ">
        {collection.map((item) => (
          <div
            key={item.id}
            onClick={() => {
              setNoteFlag(true);
              setSelectedNote(item);
            }}
          >
            <NotesIcon title={item.title} />
          </div>
        ))}
        <div
          className="absolute text-black font-thin border text-[9px] p-0.5 top-2 right-2 hover:cursor-pointer hover:scale-105 aspect-square bg-(--old-gray)"
          onClick={() => setFlag((prev) => !prev)}
        >
          {t.create}
          <IoMdCreate />
        </div>
        {flag && (
          <div className="absolute w-[95%] h-[95%] top-1/2 left-1/2 -translate-1/2">
            <CreateNote setFlag={setFlag} setCollection={setCollection} />
          </div>
        )}
      </div>
      {noteFlag && selectedNote && (
        <div className="absolute w-[90%] h-[90%] top-1/2 left-1/2 -translate-1/2">
          <NotesCard collection={selectedNote} setNoteFlag={setNoteFlag} handleDelete={handleDelete} dl={t.delete} />
        </div>
      )}
    </div>
  );
};

export default NotesPage;
