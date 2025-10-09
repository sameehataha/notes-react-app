import logo from '../../assets/notesicon.png'

export const Navbar = () => {
    return (
        <header className='flex px-5 py-1 gap-3 border-b-2 border-dimgray-100'>
            <div className='w-15 h-15'> 
                <img className='w-full h-full' src={logo} alt='logo'/>
            </div>
            <h1 className="text-5xl font-bold text-black-500">SnapNotes</h1>
        </header>
    )
}