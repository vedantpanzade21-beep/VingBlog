
import { useSelector } from 'react-redux';
import { useNavigate , Link } from 'react-router-dom';
import OwnerButton from './ownerButton';
import { Container, Logo } from '../indexs';
import Adjustbtn from '../Adjustbtn';
import UserButton from '../USER SETTING INFORMATION/LogUserLogo/UserLogo';
import service from '../../services/appwrite/databasesConfig';
function Header({ isOpen, onToggle , isCick }) {
    const authstatus = useSelector((state) => state.auth?.status);
    const naviforce = useNavigate();
    const userData = useSelector((state) => state.auth?.userData);
    const avatar = userData?.avatarUrl
        ? service.getAvatar({ fileId: userData.avatarUrl })
        : null;
    const navTitle = [
        { name: "Home", slug: '/', isactive: true },
        { name: "Get Started →", slug: '/login', isactive: !authstatus },
        { name: "SignUP", slug: '/signin', isactive: !authstatus },
        { name: "ALLPosts", slug: '/all-posts', isactive: authstatus },
        { name: "CreatePost +", slug: '/add-post', isactive: authstatus },
        { name: "SavedPosts ⫫", slug: '/saved-posts', isactive: authstatus },
    ];

    return (
        <Container>
            <nav className="
                w-full accent-bg
                flex flex-col sm:flex-row
                items-center justify-between
                gap-4 sm:gap-6
                px-4 sm:px-6 lg:px-10
                py-4
            ">
                <Link 
                to ='/'
                >
        <Logo className="text-white shrink-0" />
                </Link>
                

                <div className="w-full sm:w-auto">
                    <ul className="
                        flex flex-wrap
                        justify-center sm:justify-end
                        items-center
                        gap-x-3 sm:gap-x-5 lg:gap-x-8
                        gap-y-2 sm:gap-y-3
                    ">
                        {navTitle.map((title) => title.isactive ? (
                            <li
                                key={title.name}
                                className="
                                    text-gray-200
                                    font-bold
                                    border accent-border-70 p-2 
                                    rounded-lg
                                    text-xs sm:text-sm lg:text-base
                                    hover:text-white
                                    transition-colors duration-200
                                "
                            >
                                <button
                                    className="cursor-pointer whitespace-nowrap"
                                    onClick={() => naviforce(title.slug)}
                                >
                                    {title.name}
                                </button>
                            </li>
                        ) : null)}

                        <li className="shrink-0">
                            <Adjustbtn
                                toggle={onToggle}
                                isOpen={isOpen}
                            />
                        </li>
                         {authstatus && (
                           <li className='shrink-0'>
                             <UserButton 
                             onClick={isCick}
                             username={userData?.name}
                             avatorUrl={avatar}
                             />
                           </li>
                        )}
                       <li className='shrink-0 border accent-border-70 rounded-lg'>
                         <OwnerButton/>
                        </li>
                    </ul>
                </div>
            </nav>
        </Container>
    );
}

export default Header;
