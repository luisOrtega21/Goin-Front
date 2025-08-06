import { useRouter } from "next/router";
import { useMutation } from "react-query";
import { async } from "rxjs";
import { useCookie } from "../hooks/useStorage";
import { BASE_URL_AUTH_SERVICE } from "../config/variables";

const usePassword = () => {
  const [token] = useCookie({ key: "goin-token" });
  const [recoveryEmail] = useCookie({ key: "recoveryEmail" });

  const { push } = useRouter();
  const {
    mutateAsync: passwordRecoveryMutation,
    isLoading,
    error,
    data: sendEmailSuccess,
  } = useMutation("passwordRecovery", async ({ email }) => {
    const res = await fetch(
      `${BASE_URL_AUTH_SERVICE}/api/Identity/ForgotPassword`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: token },
        body: JSON.stringify({ to: email }),
      }
    );
    if (!res.ok) {
      throw new Error("hubo un error");
    }
    const data = await res.json();
    return data;
  });

  const {
    mutateAsync: setNewPasswordMutation,
    loading: isLoadingNewPassword,
    errorNewPassword,
    data: newPasswordSuccess,
  } = useMutation("newPassword", async (newPassword) => {
    const res = await fetch(
      `${BASE_URL_AUTH_SERVICE}/api/Identity/ChangePassword`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: token },
        body: JSON.stringify({ email: recoveryEmail, password: newPassword }),
      }
    );
    if (res.status === 200) {
      const data = true;

      return data;
    }
    if (!res.ok) {
      throw new Error("hubo un error");
    }
  });

  const sendEmail = async ({ email }) => {
    try {
      await passwordRecoveryMutation({ email });
    } catch (error) {
      console.log(error);
    }
  };

  const setNewPassword = async (password) => {
    try {
      await setNewPasswordMutation(password);
    } catch (error) {
      console.log(error);
    }
  };

  return {
    //loadingPassword: logInMutation.isLoading,
    //errorLogIn: logInMutation.isError,
    isLoading,
    sendEmailSuccess,
    errorNewPassword,
    isLoadingNewPassword,
    sendEmail,
    setNewPassword,
    newPasswordSuccess,
    error,
  };
};

export default usePassword;
