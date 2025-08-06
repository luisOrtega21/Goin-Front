import { useMutation, useQuery, useQueryClient } from "react-query"
import { BASE_URL_TABLES_SERVICE } from '../config/variables'
import { useCookie } from "../hooks/useStorage"
import { alertService } from "../service/AlertService"

const useTables = ( setError ) => {
    const [token] = useCookie({key: 'goin-token'})

    const client = useQueryClient()
    const { data: flats, isLoading: loadingGetFlats, refetch } = useQuery("getFlats", async () => {
        const response = await fetch(`${BASE_URL_TABLES_SERVICE}/api/Flats`, {
            method: "GET",
            headers: { Authorization: token }
        })
        return await response.json()
    })

    const { isLoading, mutateAsync } = useMutation("createRoomStructure", async (flat) => {
        const res = await fetch(`${BASE_URL_TABLES_SERVICE}/api/Flats`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: token 
                },
                body: JSON.stringify(flat)
            })
            if(res.status===201 || res.status===200 || res.status===204 ){
                alertService.success("Piso  creado correctamente.");
                return;
              } else {
                return res.text().then(text => {
                  alertService.error(text);
                  throw new Error(text)})
               
              }   

       
    })

    const { isLoading: loadingUpdateStateTable, mutateAsync: updateStateTableMutation } = useMutation("updateStateTable", async ({ flatId, tableId, state }) => {
        const states = {
            "Busy": 0,
            "Free": 1,
            "Reserved": 2,
            "OutOfService": 3
        }
        const currentState = states[state]

        await fetch(`${BASE_URL_TABLES_SERVICE}/api/Flats/flats/${flatId}/table/${tableId}`, {
            method: "PATCH",
            headers: {
                "Content-type": "application/json; charset=UTF-8",
                Authorization: token
            },
            body: JSON.stringify(
                [
                    {
                        "path": "/state",
                        "op": "replace",
                        "value": `${currentState}`
                    }
                ]
            )
        })

    }, {
        onSuccess() {
            client.invalidateQueries("getFlats")
        }
    })

    const { isLoading: loadingUpdateTable, mutateAsync: updateTableMutation } = useMutation("updateTable", async (table) => {
        const { number, xPosition, yPosition, tableCapacity, flatId, tableId } = table
        await fetch(`${BASE_URL_TABLES_SERVICE}/api/Flats/flats/${flatId}/table/${tableId}`, {
            method: "PATCH",
            headers: {
                "Content-type": "application/json; charset=UTF-8",
                Authorization: token
            },
            body: JSON.stringify(
                [
                    {
                        "path": "/number",
                        "op": "replace",
                        "value": number
                    },
                    {
                        "path": "/xPosition",
                        "op": "replace",
                        "value": xPosition
                    },
                    {
                        "path": "/yPosition",
                        "op": "replace",
                        "value": yPosition
                    },
                    {
                        "path": "/tableCapacity",
                        "op": "replace",
                        "value": tableCapacity
                    },
                ]
            )

        })
    })

    const { isLoading: loadingDeleteTable, mutateAsync: deleteTableMutation } = useMutation("deleteTable", async ({ flatId, tableId }) => {
        const res=await fetch(`${BASE_URL_TABLES_SERVICE}/api/Flats/flats/${flatId}/tables/${tableId}`, {
            method: "DELETE",
            headers: { Authorization: token }
        })
        if(res.status===201 || res.status===200 || res.status===204 ){
            alertService.success("Mesas eliminadas correctamente.");
            return;
          } else {
            return res.text().then(text => {
              alertService.error(text);
             
              throw new Error(text)})
           
          }   

    }, {
        onSuccess() {
            client.invalidateQueries("getFlats")
        }
    })

    const { isLoading: loadingDeleteFlat, mutateAsync: deleteFlatMutation } = useMutation("deleteFlat", async ({ flatIds }) => {
       const res= await fetch(`${BASE_URL_TABLES_SERVICE}/api/Flats/${flatIds}`, {
            method: "DELETE",
            headers: { Authorization: token }
        })
        if(res.status===201 || res.status===200 || res.status===204 ){
            alertService.success("Piso eliminado correctamente.");
            return;
          } else {
            return res.text().then(text => {
              alertService.error(text);
              throw new Error(text)})
           
          }   

    }, {
        onSuccess() {
            client.invalidateQueries("getFlats")
        }
    })

    const { isLoading: loadingNewTable, mutateAsync: newTableMutation, error: errorNewTable } = useMutation("newTable", async (table) => {
        const { flatId, number, tableCapacity, state, xPosition, yPosition } = table;

        const res = await fetch(`${BASE_URL_TABLES_SERVICE}/api/Flats/flats/${flatId}/tables`, {
            method: "POST",
            headers: {
                "Content-type": "application/json; charset=UTF-8",
                headers: { Authorization: token }
            },
            
            body: JSON.stringify(
                {
                    number,
                    tableCapacity,
                    state,
                    xPosition,
                    yPosition,
                }
            )
        })

        if (!res.ok) {
            const msg = `Mesa ${number} ya existe`;
            alertService.error(msg)
            throw new Error(msg)
        }else{
            const msg = `Mesa ${number} agregada`;
            alertService.success(msg)
        }

    }, {
        onSuccess() {
            client.invalidateQueries("getFlats")
        },
    })

    const newFlatAndTables = async (flat) => {
        try {
            await mutateAsync(flat)
        } catch (error) {
            throw new Error(error)
        }
    }

    const updateStateTable = async ({ flatId, tableId, state }) => {
        try {
            await updateStateTableMutation({ flatId, tableId, state })
        } catch (error) {
            throw new Error(error)
        }
    }

    const updateTable = async (table) => {
        await updateTableMutation(table)
    }

    const deleteTable = async ({ flatId, tableId }) => {
        await deleteTableMutation({ flatId, tableId })
    }

    const newTable = async (table) => {
        try {
            await newTableMutation(table)
        } catch (error) {
            console.log(error)
        }
    }

    const deleteFlat = async ({ flatIds }) => {
        await deleteFlatMutation({ flatIds })
    }

    return {
        loadingNewFlatAndTables: isLoading,
        newFlatAndTables,
        loadingGetFlats,
        flats: flats?.sort((a, b) => a.number - b.number),
        
       
        updateStateTable,
        loadingUpdateStateTable,
        updateTable,
        loadingUpdateTable,
        deleteTable,
        loadingDeleteTable,
        newTable,
        loadingNewTable,
        errorNewTable,
        deleteFlat,
        loadingDeleteFlat,
        refetch,
        loadingGetFlats
    }
}

export default useTables
