import { NavLink } from 'react-router-dom'
//import './style.css'
import 'tailwindcss'
import Search from '../search/search';
const Navbar = () => {
    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Watchlist', path: '/watchlist' },
        { name: 'Favlist', path: '/favlist' },
        { name: 'Contact', path: '/contact' }
    ];
  return (
    <>
    <header className='container mx-auto flex justify-between items-center py-4 px-5'>
    <div>
        <h2>
            <NavLink className='text-xl font-bold' to='/'>IMDB APP</NavLink>
        </h2>
    </div>
    <nav>
        <ul className='flex space-x-6 font-medium'>
            {
           navLinks && navLinks.map((link) => (
                <li key={link.path}>
                    <NavLink className={({isActive})=>{
                            return isActive ? "text-blue-500 border-b-2 border-blue-500" : "text-gray-500 hover:text-blue-500"
                    }} to={link.path}>{link.name}</NavLink>
                </li>
            ))
            }
        </ul>

    </nav>
    <Search />
    </header>
    </>
  )
}

export default Navbar