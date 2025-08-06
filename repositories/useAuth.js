import { useRouter } from "next/router";
import { useContext,useEffect } from "react";
import { useMutation } from "react-query";
import { AuthUserContext } from "../context/AuthUserContext";
import { useCookieStorage } from "../hooks/useStorage";
import { parseJwt } from "../utils/commonFunctions";
import { BASE_URL_AUTH_SERVICE } from "../config/variables";

const useAuth = () => {
    const { push } = useRouter()
    const { dispatch } = useContext(AuthUserContext);
    const { removeCookie, setCookie } = useCookieStorage()

    const { mutateAsync: logInMutation, isLoading, error } = useMutation("logIn", async ({ email, password }) => {
        const res = await fetch(`${BASE_URL_AUTH_SERVICE}/api/Identity/Login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        })
        return await res.json()
    })





    
    const logIn = async ({ email, password }) => {
      
        try {
            const data = await logInMutation({ email, password });
            const parsedToken=await parseJwt( data?.entity.token)
          
            const userData={
                ...data?.entity,userName:parsedToken?.userName,
                userId:parsedToken?.userId,
                userEmail:parsedToken?.email,
                isLoading:false,
                isAuthenticated:true
            }
     
           
            setCookie("goin-token", data?.entity.token)
            setCookie("goin-user-roles", data?.entity.roles)
            setCookie("goin-userName", userData?.userName)
            setCookie("goin-userId", userData?.userId)
            setCookie('goin-email',userData?.userEmail)
            dispatch({ type: 'setUserSettings', payload: userData })
            push("/selectCompany")
        } catch (error) {
            throw new Error(error)
        }
    }

    const logOut = () => {
        dispatch({ type: 'clearSettings' })
        removeCookie("goin-token")
        removeCookie("goin-user-roles")
        removeCookie("goin-userName")
        removeCookie("goin-userId")
        removeCookie("companyId")
        removeCookie("fastTable")
        removeCookie("goin-email")
        push("/")
    }

    return {
        logIn,
        loadingLogIn: isLoading,
        errorLogIn: error,
        logOut
    }

}

export default useAuth;
