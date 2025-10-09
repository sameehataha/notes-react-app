import { NavLink } from "react-router-dom"

export const SideBar = () => {
    const getStyles = ({isActive}) => {
    const styles = 'flex items-center gap-2 px-2 py-1 rounded-tr-full rounded-br-full'
    return isActive 
        ? `text-slate-50 bg-slate-400 ${styles}`
        : `hover:bg-slate-400 hover:text-slate-50 ${styles}`;
};
     return (
        <aside className="flex flex-col gap-3 border-r-2 border-lightgray w-[150px] h-screen p-3"> 
            <NavLink to='/' className={getStyles}>
                <span className="material-icons-outlined">
                    home
                </span>
                <span>Home</span>
            </NavLink>
            
            <NavLink to='/archive' className={getStyles}>
                <span className="material-icons-outlined">
                    archive
                </span>
                <span>Archive</span>
            </NavLink>
            
            <NavLink to='/important' className={getStyles}>
                <span className="material-icons-outlined">
                    label_important
                </span>
                <span>Important</span>
            </NavLink>
            
            <NavLink to='/bin' className={getStyles}>
                <span className="material-icons-outlined">
                    delete
                </span>
                <span>Bin</span>
            </NavLink>
        </aside>
     )
}
