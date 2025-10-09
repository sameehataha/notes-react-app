import { SideBar } from "../../../components/SideBar";
import { Navbar } from "../../../components/Navbar";
import { useNotes } from "../../../context/notes-context";
import { NotesCard } from "../../../components/NotesCard";

export const Archive = () => {
  const { archive } = useNotes();
  
  return (
    <>
      <Navbar />
      <main className="flex gap-5 p-4">
        <SideBar />
        <div className="flex flex-col w-full mt-7 ml-10">
          <h3 className="text-xl font-semibold mb-4">Archived Notes</h3>
          <div className="flex flex-wrap gap-6">
            {archive?.length > 0 ? (
              archive.map(({ id, title, text, isPinned }) => (
                <NotesCard
                  key={id}
                  id={id}
                  title={title}
                  text={text}
                  isPinned={isPinned}
                />
              ))
            ) : (
              <p className="text-gray-500">No archived notes yet.</p>
            )}
          </div>
        </div>
      </main>
    </>
  );
};