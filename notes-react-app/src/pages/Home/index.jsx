import { Navbar } from "../../components/Navbar";
import { Fragment } from "react";
import { SideBar } from "../../components/SideBar";
import { useNotes } from "../../context/notes-context";
import { NotesCard } from "../../components/NotesCard";


export const Home = () => {
  const { title, text, notes, archive, notesDispatch } = useNotes();
  const onTitleChanged = (e) => {
    notesDispatch({
      type: "TITLE",
      payload: e.target.value,
    });
  };

  const onTextChanged = (e) => {
    notesDispatch({
      type: "TEXT",
      payload: e.target.value,
    });
  };

  const onAddClick = () => {
    notesDispatch({
      type: "ADD_NOTE",
    });
    notesDispatch({
      type: "CLEAR_INPUT",
    });
  };

  const pinnedNotes =
    notes?.length > 0 && notes.filter(({ isPinned }) => isPinned);
  const otherNotes =
    notes?.length > 0 && notes.filter(({ isPinned }) => !isPinned);
  console.log(archive)
  return (
    <Fragment>
      <Navbar />
      <main className="flex gap-5 p-4">
        <SideBar />
        <div className="flex flex-col w-screen mt-7">
          <div className="flex flex-col w-[300px] shrink-0 self-center">
            <input
              value={title}
              onChange={onTitleChanged}
              className="border w-full p-2 mb-2 rounded-md"
              placeholder="Enter title"
            />

            <div className="relative">
              <textarea
                value={text}
                onChange={onTextChanged}
                className="border w-full h-32 p-2 pr-10 resize-none rounded-md"
                placeholder="Enter text"
              />
              <button
                disabled={title.length === 0}
                onClick={onAddClick}
                type="button"
                className="absolute bottom-2 right-2 bg-black text-white rounded-full p-1 hover:bg-gray-800"
              >
                <span className="material-icons-outlined text-sm">add</span>
              </button>
            </div>
          </div>
          <div className="mt-14 ml-10 flex-col gap-5">
            {pinnedNotes?.length > 0 && (
              <div className="flex flex-col gap-4 mb-8">
                <h3 className="text-xl font-semibold">Pinned Notes</h3>
                <div className="flex flex-wrap gap-6">
                  {pinnedNotes.map(({ id, title, text, isPinned }) => (
                    <NotesCard
                      key={id}
                      id={id}
                      title={title}
                      text={text}
                      isPinned={isPinned}
                    />
                  ))}
                </div>
              </div>
            )}
            <div>
              {pinnedNotes?.length > 0 && <h3 className="text-xl font-semibold mb-4">Other Notes</h3>}
              <div className="flex flex-wrap gap-6">
                {otherNotes?.length > 0 &&
                  otherNotes.map(({ id, title, text, isPinned }) => (
                    <NotesCard
                      key={id}
                      id={id}
                      title={title}
                      text={text}
                      isPinned={isPinned}
                    />
                  ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </Fragment>
  );
};
