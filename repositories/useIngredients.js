import { useMutation,useQuery } from "react-query";
import { BASE_URL_INGREDIENTS_SERVICE } from "../config/variables";
import { useCookie } from "../hooks/useStorage";
import { alertService } from "../service/AlertService";

const useIngredients = () => {
  const [token] = useCookie({ key: "goin-token" });

  const getingredientByIdData=async(id)=>{
    
  
    
    const a=await fetch( `${BASE_URL_INGREDIENTS_SERVICE}/api/Ingredient/${id}`, { headers: { Authorization: token } }).then((results) => {
    
        return  results.json();
    
   
  })
  .then((data) => {
    return data
  });

return a
}



  const createIngredient = useMutation(
    "createIngredient",
    async (newIngredient) => {
      const res = await fetch(
        `${BASE_URL_INGREDIENTS_SERVICE}/api/Ingredient`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: token },
          body: JSON.stringify(newIngredient),
        }
      );

      if (res.status===201 || res.status===200 || res.status===204 ) {
        alertService.success("Ingrediente creado correctamente.");
        return;
      } else {
        return res.text().then(text => {
          alertService.error(text);
          throw new Error(text)})
       
      }
    }
  );

  const editIngredient = useMutation(
    "editIngredient",
    async (newIngredient) => {
      const finalItem = { ...newIngredient };
      const res = await fetch(
        `${BASE_URL_INGREDIENTS_SERVICE}/api/Ingredient/${finalItem.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json", Authorization: token },
          body: JSON.stringify({ ...newIngredient }),
        }
      );
      if (res.status === 204) {
        alertService.success("Ingrediente actualizado correctamente.");
        return;
      } else {
        return res.text().then(text => {
          alertService.error(text);
          throw new Error(text)})
      }
      const data = await res.json();
      return data;
    }
  );

  const deleteIngredient = useMutation(
    "deleteIngredient",
    async (newIngredient) => {
      const res = await fetch(
        `${BASE_URL_INGREDIENTS_SERVICE}/api/Ingredient/${newIngredient}`,
        {
          headers: {
            accept: "*/*",
            "Content-Type": "application/json-patch+json",
            Authorization: token,
          },
          method: "DELETE",
        }
      );
      if (res.status === 204) {
        alertService.success("Ingrediente eliminado correctamente.");
        return;
      } else {
        return res.text().then(text => {
          alertService.error(text);
          throw new Error(text)})
      }
      const data = await res.json();
      return data;
    }
  );


  const getIngredientById = async (ingredientId) => {
    
    if(!ingredientId) return;
    try {
      return await getingredientByIdData(ingredientId);
      
    } catch (error) {
      console.log(error)
      //alertService.error("No se ha podido crear el ingrediente");
    }
  };

  const createNewIngredient = async (newIngredient, setShowModal,refetchAll) => {
    
    try {
      await createIngredient.mutateAsync(newIngredient).then(()=>{ 

        if(setShowModal){
          setShowModal()
        }
        refetchAll()
         return true
      });
    } catch (error) {
      console.log(error)
     
    }
  };
  const editNewIngredient = async (newIngredient, setShowModal,refetchAll) => {
    try {
      await editIngredient.mutateAsync(newIngredient).then(()=>{ setShowModal(false)
        refetchAll()});
     
    } catch (error) {
      console.log(error)
    }
  };
  const deleteNewIngredient = async (newIngredient, setShowModal,refetchAll) => {
    try {
      await deleteIngredient.mutateAsync(newIngredient).then(()=>{ setShowModal(false)
        refetchAll()});
    } catch (error) {
      console.log(error)
    }
  };

  return {
    getIngredientById,
   
    createNewIngredient,
    editNewIngredient,
    deleteNewIngredient,
  };
};

export default useIngredients;
