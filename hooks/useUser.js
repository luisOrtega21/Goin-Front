import { useEffect, useState } from "react"
import { useCookieStorage } from "./useStorage"

const useUser = () => {
    const { getCookie } = useCookieStorage()
    const [roles, setRoles] = useState(getCookie("goin-user-roles"))
    const rol=getCookie("goin-user-roles")
   // const user = {
        //username: "jorge",
        //email: "jorge@jorge.com",
        //roles: ["admin"],
        // roles: ["cashier"],
        // roles: ["waiter"],
        // roles: ["admin", "cashier", "waiter"]
    //}

    const isAdmin = rol?.includes("Administrator")
    const isCashier = rol?.includes("Cashier")
    const isWaiter = rol?.includes("Waiter")

    return {
        //user,
        roles,
        isAdmin,
        isCashier,
        isWaiter
    }
}
export default useUser
