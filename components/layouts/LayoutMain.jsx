import Navbar from './NavBar'
import Aside from './Aside'
import useToggle from '../../hooks/useToggle'
import { useScreenType } from '../../hooks/useScreenType'
import Hamburger from 'hamburger-react'
import { AsideLinks } from './aside-links'
import Link from 'next/link'
import SubMenu from './SubMenu'
import useUser from '../../hooks/useUser'
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import PersonPinIcon from '@mui/icons-material/PersonPin';
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';
import { ROLES } from '../../config/const'

function LayoutMain({ children }) {
    const typeScreen = useScreenType()
    const { isAdmin, isCashier,isWaiter } = useUser()
    const [openMenuMobile, setOpenMenuMobile] = useToggle(false)
//const isAdmin=false
//const isCashier=false
//const isWaiter=true
    const roleName = isAdmin ? ROLES.ADMIN : isCashier ? ROLES.CASHIER : ROLES.WAITER
    const isMobile = typeScreen === "fullscreen"
    const showByRole = () => {
        if (isAdmin) {
          return AsideLinks.map((item) => {
            const hasSubLinks = item.subLinks?.length > 0;
    
            if (item.title === "Administración" && !isAdmin) return null;
    
            return <div key={item.title} data-tip={item.title} className="w-full text-white relative mt-1">
                                        {
                                            hasSubLinks ?
                                                <SubMenu
                                                    item={item}
                                                    subLinks={item.subLinks}
                                                />
                                                :
                                                <Link href={item.path}>
                                                    <a className={`${isMobile ? 'hover:bg-blue-goin' : 'hover:bg-purple-goin'} py-2.5 px-3 rounded-md`}>
                                                        {item.icon}
                                                        <span className="ml-1">{item.title}</span>
                                                    </a>
                                                </Link>
                                        }
                                    </div>
          });
        }
        if (isCashier) {
          return AsideLinks.map((item) => {
            const hasSubLinks = item.subLinks?.length > 0;
            return <div key={item.title} data-tip={item.title} className="w-full text-white relative mt-1">
            {
                hasSubLinks ?
                    <SubMenu
                        item={item}
                        subLinks={item.subLinks.filter(
                            (sublink) => sublink.name === "Mesas"
                          )}
                    />
                    :
                    <Link href={item.path}>
                        <a className={`${isMobile ? 'hover:bg-blue-goin' : 'hover:bg-purple-goin'} py-2.5 px-3 rounded-md`}>
                            {item.icon}
                            <span className="ml-1">{item.title}</span>
                        </a>
                    </Link>
            }
        </div>
          
          });
        }
        if (isWaiter) {
          return AsideLinks.map((item) => {
            const hasSubLinks = item.subLinks?.length > 0;
    
            if (
              item.title !== "Pedidos" &&
              item.title !== "Administración" &&
              item.title !== "Inicio"
            ) {
              return null;
            } else {
                return <div key={item.title} data-tip={item.title} className="w-full text-white relative mt-1">
                {
                    hasSubLinks ?
                        <SubMenu
                            item={item}
                            subLinks={item.subLinks.filter(
                                (sublink) => sublink.name === "Mesas"
                              )}
                        />
                        :
                        <Link href={item.path}>
                            <a className={`${isMobile ? 'hover:bg-blue-goin' : 'hover:bg-purple-goin'} py-2.5 px-3 rounded-md`}>
                                {item.icon}
                                <span className="ml-1">{item.title}</span>
                            </a>
                        </Link>
                }
            </div>
            }
          });
        }
      };
    return (
        <div className="antialiased min-h-screen h-screen flex font-nexa">
            {
                isMobile ?
                    <nav
                        className={`overflow-y-auto	 w-64 bg-gradient-to-t from-blue-goin to-purple-goin text-white  fixed inset-0 transform lg:transform-none duration-200 z-10 h-screen p-3 dark:bg-gradient-to-t dark:from-gray-600 dark:to-gray-700 dark:text-gray-300 ${openMenuMobile ? 'translate-x-0 ease-in opacity-100' : '-translate-x-full ease-out hidden'}`}
                    >
                        <div className="flex justify-end" onClick={() => setOpenMenuMobile(!openMenuMobile)}>
                            <Hamburger toggled={openMenuMobile} toggle={setOpenMenuMobile} />
                        </div>
                        <ul className="flex flex-col">
                            <div className="text-center flex items-center ml-3">
                                {isAdmin ? <PersonPinIcon fontSize="large" /> : isCashier ? <PersonAddAltIcon fontSize="large" /> : <DirectionsRunIcon fontSize="large" />}
                                {isMobile && <span>{roleName}</span>}
                            </div>
                            {showByRole()}
                            
                        </ul>
                    </nav> : <Aside />
            }

            <div className="w-full h-full flex flex-col justify-between">
                <Navbar
                    openMenuMobile={openMenuMobile}
                    isMobile={isMobile}
                    setOpenMenuMobile={setOpenMenuMobile}
                />
                {children}
            </div>
        </div>

    )
}

export default LayoutMain
