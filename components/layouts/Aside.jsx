import { AsideLinks } from "./aside-links";
import Link from "next/link";
import LogOut from "./LogOut";
import useToggle from "../../hooks/useToggle";
import SubMenu from "./SubMenu";
import useUser from "../../hooks/useUser";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import PersonAddAltIcon from "@mui/icons-material/PersonAddAlt";
import PersonPinIcon from "@mui/icons-material/PersonPin";
import ReactTooltip from "react-tooltip";
import { useScreenType } from "../../hooks/useScreenType";
import { ROLES } from "../../config/const";

const Aside = () => {
  const typeScreen = useScreenType();
  const { isAdmin, isCashier,isWaiter } = useUser()
  const [mainMenu, setMainMenu] = useToggle(false);

  const handleShowMainMenu = () => {
    setMainMenu(!mainMenu);
  };
  
  //const isAdmin = false;
  //const isCashier = false;
  //const isWaiter = true;
 
  const showCompleteMenu = mainMenu === true;
  const isMobile = typeScreen === "fullscreen";
  const roleName = isAdmin
    ? ROLES.ADMIN
    : isCashier
    ? ROLES.CASHIER
    : ROLES.WAITER;
  const showByRole = () => {
    if (isAdmin) {
      return AsideLinks.map((item) => {
        const hasSubLinks = item.subLinks?.length > 0;

        if (item.title === "Administración" && !isAdmin) return null;

        return (
          <div
            key={item.title}
            data-tip={item.title}
            className="w-full text-white relative mt-1"
          >
            {hasSubLinks ? (
              <SubMenu
                item={item}
                subLinks={item.subLinks}
                showCompleteMenu={showCompleteMenu}
                setMainMenu={setMainMenu}
                mainMenu={mainMenu}
              />
            ) : (
              <Link href={item.path}>
                <a className="hover:bg-purple-goin py-2.5 px-3 rounded-md">
                  {item.icon}
                  {showCompleteMenu && (
                    <span className="ml-1">{item.title}</span>
                  )}
                </a>
              </Link>
            )}
            {!showCompleteMenu && (
              <ReactTooltip
                delayShow={500}
                delayHide={0}
                backgroundColor="#A13993"
                textColor="#fff"
              />
            )}
          </div>
        );
      });
    }
    if (isCashier) {
      return AsideLinks.map((item) => {
        const hasSubLinks = item.subLinks?.length > 0;

        return (
          <div
            key={item.title}
            data-tip={item.title}
            className="w-full text-white relative mt-1"
          >
            {hasSubLinks ? (
              <SubMenu
                item={item}
                subLinks={item.subLinks.filter(
                  (sublink) => sublink.name === "Mesas"
                )}
                showCompleteMenu={showCompleteMenu}
                setMainMenu={setMainMenu}
                mainMenu={mainMenu}
              />
            ) : (
              <Link href={item.path}>
                <a className="hover:bg-purple-goin py-2.5 px-3 rounded-md">
                  {item.icon}
                  {showCompleteMenu && (
                    <span className="ml-1">{item.title}</span>
                  )}
                </a>
              </Link>
            )}
            {!showCompleteMenu && (
              <ReactTooltip
                delayShow={500}
                delayHide={0}
                backgroundColor="#A13993"
                textColor="#fff"
              />
            )}
          </div>
        );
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
          return (
            <div
              key={item.title}
              data-tip={item.title}
              className="w-full text-white relative mt-1"
            >
              {hasSubLinks ? (
                <SubMenu
                  item={item}
                  subLinks={item.subLinks.filter(
                    (sublink) => sublink.name === "Mesas"
                  )}
                  showCompleteMenu={showCompleteMenu}
                  setMainMenu={setMainMenu}
                  mainMenu={mainMenu}
                />
              ) : (
                <Link href={item.path}>
                  <a className="hover:bg-purple-goin py-2.5 px-3 rounded-md">
                    {item.icon}
                    {showCompleteMenu && (
                      <span className="ml-1">{item.title}</span>
                    )}
                  </a>
                </Link>
              )}
              {!showCompleteMenu && (
                <ReactTooltip
                  delayShow={500}
                  delayHide={0}
                  backgroundColor="#A13993"
                  textColor="#fff"
                />
              )}
            </div>
          );
        }
      });
    }
  };
  return (
    <aside
      className={`${
        isMobile ? "hidden" : "flex"
      } flex-col justify-between bg-gradient-to-t from-purple-goin to-blue-goin dark:bg-gradient-to-t dark:from-gray-600 dark:to-gray-700 dark:text-gray-300 ${
        showCompleteMenu && "w-72 md:w-60"
      }`}
    >
      <div
        style={{ backgroundColor: "#2D3194" }}
        className="text-center flex items-center justify-center text-white"
      >
        {isAdmin ? (
          <PersonPinIcon fontSize="large" />
        ) : isCashier ? (
          <PersonAddAltIcon fontSize="large" />
        ) : (
          <DirectionsRunIcon fontSize="large" />
        )}
        {showCompleteMenu && <span>{roleName}</span>}
      </div>
      <div className="h-full overflow-y-auto overflow-x-hidden flex flex-col gap-y-4 mx-0.5 my-2">
        {showByRole()}
      </div>
      <div
        className={`${
          showCompleteMenu && "flex items-center justify-between px-2"
        }`}
      >
        <div className="flex justify-center cursor-pointer hover:bg-purple-goin py-2.5 px-3 rounded-md mx-1">
          <LogOut />
        </div>
        <div className="flex justify-center my-2">
          <svg
            className="w-10 h-10"
            viewBox="0 0 86 86"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M7.4112 0H78.5548C82.631 0 85.9661 3.335 85.9661 7.4112V78.5548C85.9661 82.631 82.631 85.9661 78.5548 85.9661H7.4112C3.335 85.9661 0 82.631 0 78.5548V7.4112C0 3.335 3.335 0 7.4112 0V0ZM7.4112 2.95819H78.5548C81.0039 2.95819 83.0078 4.9621 83.0078 7.4112V78.5548C83.0078 81.0039 81.0039 83.0078 78.5548 83.0078H7.4112C4.9621 83.0078 2.95819 81.0039 2.95819 78.5548V7.4112C2.95819 4.9621 4.9621 2.95819 7.4112 2.95819V2.95819Z"
              fill="white"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M54.18 29.6057V46.8472H49.9305V29.6057H54.18ZM43.2871 9.4504C56.9367 9.4504 68.6801 17.6065 73.9132 29.3105C73.8051 29.2439 73.6946 29.179 73.5817 29.1165C72.3209 28.419 70.9106 28.0874 69.4732 28.0874C69.0724 28.0874 68.6853 28.1133 68.3106 28.1635C63.2438 19.6264 53.9346 13.903 43.2871 13.903C32.785 13.903 23.5841 19.4707 18.4727 27.8149C18.3301 27.8108 18.1869 27.8089 18.0435 27.8089C16.0398 27.8089 14.2245 28.31 12.7066 29.2062C17.9624 17.5578 29.6779 9.4504 43.2871 9.4504V9.4504ZM72.7741 58.9578C67.0972 69.4149 56.0222 76.5156 43.2871 76.5156C30.5519 76.5156 19.4772 69.415 13.8001 58.9578H18.987C24.1869 66.8518 33.1275 72.0631 43.2871 72.0631C53.4467 72.0631 62.3879 66.8518 67.5876 58.9578H72.7741V58.9578ZM21.9794 30.0932C20.7951 29.2921 19.4019 29.1179 18.0435 29.1179C13.2367 29.1179 9.33559 32.4617 9.33559 37.8257C9.33559 43.1899 12.6793 46.464 18.0435 46.464C20.1682 46.464 22.3974 47.5439 22.3974 49.9124C22.3974 52.2809 20.4817 53.6045 18.0435 53.6045C15.6177 53.6045 13.5717 52.1565 13.5508 49.9465H15.8529L11.4489 45.5426L7.04489 49.9465H9.33599C9.35429 54.5599 13.0748 57.5753 18.0435 57.5753C23.0244 57.5753 26.6469 54.6495 26.6469 49.9124C26.6469 47.718 25.9502 45.6629 23.094 44.2347C25.9154 42.9461 26.7165 39.9505 26.7165 37.8257C26.7165 35.9449 26.2289 34.2381 24.9053 32.7404L26.8211 30.3022L23.6861 27.9336L21.9794 30.0932V30.0932ZM76.753 46.8096L78.9211 46.8215L74.4931 51.2011L70.1129 46.7735L72.5035 46.7865V37.8606C72.5035 35.2482 71.0755 33.2628 68.3585 33.2628C65.7462 33.2628 63.9698 35.4572 63.9698 38.0695V46.8472H59.7552V29.6404H63.5517L63.8305 31.9741C65.5721 30.2674 67.3136 29.3965 69.4732 29.3965C73.5137 29.3965 76.753 32.4269 76.753 37.8257V46.8096V46.8096ZM75.7193 57.4904H76.3989L74.9169 54.1818H74.2373L72.7553 57.4904H73.4302L73.7134 56.8673H75.4408L75.7193 57.4904ZM75.1907 56.2869H73.9636L74.5772 54.8772L75.1907 56.2869ZM71.0325 54.1818C70.6267 54.1818 70.1406 54.1818 69.7346 54.1818V57.4904C70.1406 57.4904 70.6267 57.4904 71.0325 57.4904C72.1889 57.4904 72.6986 56.6456 72.6845 55.8077C72.6703 54.9889 72.1654 54.1818 71.0325 54.1818ZM70.353 54.7718H71.0325C71.7499 54.7718 72.052 55.287 72.0662 55.8031C72.0804 56.3427 71.7829 56.891 71.0325 56.891H70.353V54.7718ZM69.1918 57.4904V54.1818H68.5735V57.4904H69.1918ZM66.4543 54.1818C66.0485 54.1818 65.5624 54.1818 65.1564 54.1818V57.4904C65.5624 57.4904 66.0485 57.4904 66.4543 57.4904C67.6107 57.4904 68.1204 56.6456 68.1063 55.8077C68.0921 54.9889 67.5871 54.1818 66.4543 54.1818ZM65.7747 54.7718H66.4543C67.1718 54.7718 67.4737 55.287 67.488 55.8031C67.5022 56.3427 67.2048 56.891 66.4543 56.891H65.7747V54.7718ZM64.7175 56.8768H62.8627V56.1311H64.6514V55.5506H62.8627V54.7859H64.7175V54.1818H62.2444C62.2444 55.2847 62.2444 56.3907 62.2444 57.4904H64.7175V56.8768V56.8768ZM61.0456 57.4904H61.6687V54.1913H60.9559L59.9223 55.6096L58.8887 54.1913H58.1712V57.4904H58.7943V55.0919L59.8468 56.5291H59.9695L61.0456 55.0967V57.4904V57.4904ZM55.9861 54.1913V56.0838C55.9861 56.6502 55.6934 56.9948 55.179 56.9948C54.6645 56.9948 54.3246 56.6786 54.3246 56.0838V54.1913H53.7064V56.0838C53.7064 57.0798 54.3813 57.5612 55.1743 57.5612C56.0049 57.5612 56.6043 57.0609 56.6043 56.0838V54.1913H55.9861V54.1913ZM51.559 57.4904H52.1819V54.7482H53.2297V54.1818C52.2716 54.1818 51.4645 54.1818 50.5111 54.1818V54.7482H51.559V57.4904ZM48.8403 57.4904H49.52L48.038 54.1818H47.3583L45.8764 57.4904H46.5513L46.8345 56.8673H48.5619L48.8403 57.4904V57.4904ZM48.3117 56.2869H47.0846L47.6982 54.8772L48.3117 56.2869V56.2869ZM43.1106 54.1205C41.9684 54.1205 41.4115 54.9936 41.4115 55.8621C41.4115 56.7305 41.9496 57.5659 43.1106 57.5659C44.2716 57.5659 44.7955 56.7116 44.805 55.8574C44.8145 54.9936 44.248 54.1205 43.1106 54.1205V54.1205ZM43.1106 54.6868C43.8893 54.6868 44.2008 55.3098 44.1915 55.8668C44.182 56.4096 43.8893 56.9948 43.1106 56.9948C42.3318 56.9948 42.0392 56.4142 42.0251 55.8715C42.0109 55.3146 42.3318 54.6868 43.1106 54.6868ZM39.5095 57.4904H40.1324V54.7482H41.1802V54.1818C40.2221 54.1818 39.415 54.1818 38.4616 54.1818V54.7482H39.5095V57.4904V57.4904ZM38.07 54.7294C37.8198 54.2196 37.2865 54.0733 36.772 54.0733C36.1632 54.078 35.493 54.3564 35.493 55.0361C35.493 55.7771 36.1159 55.9565 36.7908 56.0367C37.2298 56.0838 37.5555 56.2114 37.5555 56.5228C37.5555 56.8815 37.1874 57.0184 36.7956 57.0184C36.3944 57.0184 36.0121 56.8579 35.8658 56.4945L35.3466 56.7636C35.592 57.3676 36.1113 57.5753 36.7862 57.5753C37.5225 57.5753 38.1737 57.2591 38.1737 56.5228C38.1737 55.7347 37.5319 55.5552 36.8429 55.4703C36.4463 55.4231 36.1064 55.3429 36.1064 55.0549C36.1064 54.8095 36.3284 54.6161 36.7908 54.6161C37.1496 54.6161 37.4611 54.7954 37.5743 54.9843L38.07 54.7294V54.7294ZM34.3083 54.1913V56.0838C34.3083 56.6502 34.0157 56.9948 33.5012 56.9948C32.9868 56.9948 32.6469 56.6786 32.6469 56.0838V54.1913H32.0287V56.0838C32.0287 57.0798 32.7036 57.5612 33.4966 57.5612C34.3272 57.5612 34.9266 57.0609 34.9266 56.0838V54.1913H34.3083V54.1913ZM31.4434 54.1818C30.9007 54.1818 30.3627 54.1818 29.8246 54.1818V54.7623H30.8204V56.0775C30.8204 56.5786 30.5561 56.9713 29.9897 56.9713C29.428 56.9713 29.1543 56.6826 29.1543 56.1154H28.5408C28.5408 57.0514 29.1449 57.5564 29.9897 57.5564C30.9007 57.5564 31.4434 56.9335 31.4434 56.0775V54.1818ZM37.5143 29.3269C32.0458 29.3269 28.6322 33.3674 28.6322 38.2786C28.6322 43.2247 31.976 47.2303 37.5491 47.2303C43.1222 47.2303 46.5009 43.2247 46.5009 38.2786C46.5009 33.3674 42.9829 29.3269 37.5143 29.3269ZM37.5491 33.1932C40.4053 33.1932 42.2166 35.7011 42.2166 38.2786C42.2166 40.891 40.6492 43.3292 37.5491 43.3292C34.4491 43.3292 32.8817 40.891 32.8817 38.2786C32.8817 35.7011 34.4839 33.1932 37.5491 33.1932ZM18.0435 32.9842C20.4817 32.9842 22.5018 34.8651 22.5018 37.8257C22.5018 40.7865 20.4817 42.5977 18.0435 42.5977C15.5704 42.5977 13.5502 40.8213 13.5502 37.8257C13.5502 34.8303 15.5704 32.9842 18.0435 32.9842ZM49.5474 24.8338C49.5474 28.1428 54.5631 28.1428 54.5631 24.8338C54.5631 21.5248 49.5474 21.5248 49.5474 24.8338Z"
              fill="white"
            />
          </svg>
        </div>
        <div className="flex justify-center mb-2">
          <button onClick={handleShowMainMenu} className=" text-white">
            {showCompleteMenu ? (
              <svg
                className="w-7 h-7"
                data-darkreader-inline-stroke=""
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
                />
              </svg>
            ) : (
              <svg
                className="w-7 h-7"
                data-darkreader-inline-stroke=""
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 5l7 7-7 7M5 5l7 7-7 7"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Aside;
