
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {  Container, Logo, Logoutbtn } from '../indexs';
import Adjustbtn from '../Adjustbtn';


function Header ({
    isOpen, 
    onToggle
}) {
    const authstatus = useSelector((state) => state.auth?.status);
    const naviforce = useNavigate();
    const navTitle = [
        {
            name : "Home",
            slug: '/',
            isactive: true,
        },
        {
             name : "Login",
            slug: '/login', 
            isactive: !authstatus,
        },
        {
             name : "SignIN",
            slug: '/signin',
            isactive: !authstatus,
        },
        {
             name : "All Posts",
            slug: '/all-posts',
            isactive: authstatus,
        },
         {
             name : "Add Post",
            slug: '/add-post',
            isactive: authstatus,
        },
        {
              name : "Saved Posts",
            slug: '/saved-posts',
            isactive: authstatus,
        }
    ]
    return (
        <Container>
            <nav className='h-1/2 accent-bg flex items-center justify-center gap-96'>
            <Logo 
            className='text-white'
            />
        <div>
            <ul className='flex justify-center items-center gap-16 '>
          {
            navTitle.map((title) => title.isactive ? (
                <li key={title.name}
                className='text-gray-200 font-bold  hover:text-gray-300 transition-all'
                >
                   <button
                   className='cursor-pointer'
                   onClick={() => naviforce(title.slug)}
                   > 
                   {title.name}
                   </button>
                </li>
            ) : null)
          }
          {authstatus && (
            <li>
                <Logoutbtn/>
            </li>
          )}
          <Adjustbtn
          toggle={onToggle}
          isOpen={isOpen}
          />
          
          </ul>
        </div>
        </nav>

        </Container>
    );
}

export default Header;
