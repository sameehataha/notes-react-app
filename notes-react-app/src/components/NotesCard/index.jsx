import { useNotes } from "../../context/notes-context";
import { findNotesinArchive } from "../../utils/findNotesinArchive";
export const NotesCard = ({ id, title, text, isPinned }) => {
  const { notesDispatch, archive} = useNotes();
    const isNotesInArchived = findNotesinArchive(archive, id)
  const onPinnedClick = (id) => {
    !isPinned ? notesDispatch({
      type: "PIN",
      payload: { id },
    }) : notesDispatch({
      type: 'UNPIN',
      payload: {id}
    })
  };
  
  const onArchiveClick = (id) => {
    !isNotesInArchived ? notesDispatch({
      type: 'ADD_TO_ARCHIVE',
      payload: {id}
    }) : notesDispatch({
      type: 'REMOVE_FROM_ARCHIVE',
      payload: {id}
    })
  }
 

  return (
    <div
      key={id}
      className="w-[250px] border border-neutral-800 rounded-md p-3 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col"
    >
      <div className="flex justify-between items-start mb-2">
        <p className="font-semibold flex-1 break-words pr-2">{title}</p>
        {
          !isNotesInArchived ? <button onClick={() => onPinnedClick(id)} className="shrink-0">
          <span
            className={isPinned ? "material-icons" : "material-icons-outlined"}
          >push_pin</span>
        </button> : <></>
        }
      </div>

      <p className="text-sm mb-3 break-words flex-1">{text}</p>
      
      <div className="flex gap-2 justify-end mt-auto">
        <button onClick={() => onArchiveClick(id)} className="hover:bg-gray-100 p-1 rounded">
          <span className={isNotesInArchived ?"material-icons" : "material-icons-outlined text-lg"}>archive</span>
        </button>
        <button className="hover:bg-gray-100 p-1 rounded">
          <span className="material-icons-outlined text-lg">delete</span>
        </button>
      </div>
    </div>
  );
};