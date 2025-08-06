import Link from "next/link"
import { useEffect } from "react"
import { useCookie } from "../../hooks/useStorage"
import useToggle from "../../hooks/useToggle"

const SubMenu = ({ subLinks, item, showCompleteMenu, setMainMenu, mainMenu }) => {
    const [showSubMenu, setShowSubMenu] = useToggle(false)
    const isMobile = typeof setMainMenu === "undefined"
    const [fastTable] = useCookie({ key: "fastTable" });
    useEffect(() => {
        if (!mainMenu && setMainMenu) {
            return setShowSubMenu(false)
        }
    }, [mainMenu, setShowSubMenu, setMainMenu])


    const handleShowSubMenu = () => {
        if(setMainMenu){
            setMainMenu(true)
        }
        setShowSubMenu(!showSubMenu)
    }

    return (
        <>
            <button
                onClick={handleShowSubMenu}
                className={`${isMobile ? 'hover:bg-blue-goin': 'hover:bg-purple-goin' } py-1 px-3 rounded-md`}>
                {item.icon}
                {showCompleteMenu || typeof setMainMenu === "undefined" ? <span className="ml-1">{item.title}</span> : null}
            </button>
            {showSubMenu && subLinks.map((subLink, i) => {
                if(fastTable && subLink.name==='Mesas') return null;
                return <div key={subLink.path + i} className={`flex flex-col pl-8`}>
                    <Link href={subLink.path}>
                        <a className={`${isMobile ? 'hover:bg-blue-goin': 'hover:bg-purple-goin' } rounded-md pl-2 mr-1 py-1`}>
                            {subLink.icon}
                            <span className="ml-1">
                                {subLink.name}
                            </span>
                        </a>
                    </Link>
                </div>
            })
            }
        </>
    )
}

export default SubMenu
