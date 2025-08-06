import { useEffect, useState } from "react";
import LayoutMain from "../../components/layouts/LayoutMain";
import useTables from "../../repositories/useTables";
import Drag from "../../components/Table-Rom/Drag";
import { useScreenType } from "../../hooks/useScreenType";
import Table from "../../components/Table-Rom/Table";
import NavBar from "../../components/Table-Rom/navbar/NavBar";
import { companyName, tableTitle } from "../../config/variables";
import Head from "next/head";
import CircularProgress from "@mui/material/CircularProgress";
import { parseCookie } from "../../utils/commonFunctions";
import { useCookie } from "../../hooks/useStorage";

const Tables = () => {
  const {
    flats,
    loadingGetFlats,
    newFlatAndTables,
    loadingNewFlatAndTables,
    refetch,
  } = useTables();
  const [updateTables, setUpdateTables] = useState(false);
  const [flatSelected, setFlatSelected] = useState({});
  const [virtualRoom, setVirtualRoom] = useState(null);
  const [movedTables, setMovedTables] = useState([]);
  const typeScreen = useScreenType();
  const [fastTable] = useCookie({ key: "fastTable" });

  useEffect(() => {
    if (flats?.length > 0) {
      if (fastTable) {
        setFlatSelected(flats[0]);
      } else {
        const flatId = localStorage.getItem("goin-flat-selected");
        if (flatId) {
          const flatFound = flats.filter((flat) => flat.id === flatId)[0];

          return setFlatSelected({ ...flatFound });
        }
        setFlatSelected(flats[0]);
      }
    }
  }, [flats, fastTable]);

  useEffect(() => {
    const virtual = JSON.parse(window.localStorage.getItem("virtualRoom"));
    setVirtualRoom(virtual);
  }, []);

  const refetchFlats = () => {
    refetch();
  };

  if (loadingGetFlats)
    return (
      <LayoutMain>
        <div className="w-full h-full flex items-center justify-center">
          <CircularProgress />
        </div>
      </LayoutMain>
    );

  if (fastTable) {
    return (
      <>
        <Head>
          <title>
            {companyName}-{tableTitle}
          </title>
        </Head>
        <LayoutMain>
          <div className="h-full">
            <div>
              <div className="border w-36 rounded ml-4 text-center my-4">
                <h1 className="py-2 mx-1">Caja rápida</h1>
              </div>
            </div>
            <div className="overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 px-4">
              {flatSelected.tables
                ?.filter((tab) => tab.number === "1")
                .map((table) => {
                  return (
                    <Table
                      key={table.id}
                      table={table}
                      updateTables={updateTables}
                      virtualRoom={virtualRoom}
                      refetchFlats={refetchFlats}
                    />
                  );
                })}
            </div>
          </div>
        </LayoutMain>
      </>
    );
  }

  if (typeScreen === "fullscreen") {
    // only role mesero
    return (
      <>
        <Head>
          <title>
            {companyName}-{tableTitle}
          </title>
        </Head>
        <LayoutMain>
          <div className="h-full">
            <NavBar
              flats={flats}
              virtualRoom={virtualRoom}
              setVirtualRoom={setVirtualRoom}
              updateTables={updateTables}
              setUpdateTables={setUpdateTables}
              flatSelected={flatSelected}
              setFlatSelected={setFlatSelected}
              loadingNewFlatAndTables={loadingNewFlatAndTables}
              newFlatAndTables={newFlatAndTables}
            />
            <div className="overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 px-4">
              {flatSelected.tables?.map((table) => {
                if(table.order){
                  table.state="Busy"
                }
                return (
                  <Table
                  
                  flatSelected={flatSelected}
                    key={table.id}
                    table={table}
                    updateTables={updateTables}
                    virtualRoom={virtualRoom}
                    refetchFlats={refetchFlats}
                  />
                );
              })}
            </div>
          </div>
        </LayoutMain>
      </>
    );
  }


  return (
    <>
      <Head>
        <title>
          {companyName}-{tableTitle}
        </title>
      </Head>
      <LayoutMain>
        <NavBar
          flats={flats}
          virtualRoom={virtualRoom}
          setVirtualRoom={setVirtualRoom}
          updateTables={updateTables}
          setUpdateTables={setUpdateTables}
          flatSelected={flatSelected}
          setFlatSelected={setFlatSelected}
          loadingNewFlatAndTables={loadingNewFlatAndTables}
          newFlatAndTables={newFlatAndTables}
          movedTables={movedTables}
        />
        <div className="relative h-full select-none border mb-1 mx-4 h-screen">
          <div
            className={`absolute overflow-y-auto h-full w-full grid grid-cols-5 items-center justify-items-center ${
              updateTables && "bg-yellow-100"
            }`}
          >
            {virtualRoom
              ? virtualRoom?.tables?.map((table) => {
                if(table.order){
                  table.state="Busy"
                }
                  return (
                    <Drag
                      updateTables={updateTables}
                      key={table.id}
                      value={table.id}
                      number={table.number}
                      position={{ x: table.xPosition, y: table.yPosition }}
                      table={table}
                      setFlatSelected={setFlatSelected}
                      virtualRoom={virtualRoom}
                      setVirtualRoom={setVirtualRoom}
                    />
                  );
                })
              : flatSelected?.tables?.map((table) => {
                if(table.order){
                  table.state="Busy"
                }
                  return (
                    <Drag
                      flatSelected={flatSelected}
                      setMovedTables={setMovedTables}
                      movedTables={movedTables}
                      updateTables={updateTables}
                      key={table.id}
                      position={{ x: table.xPosition, y: table.yPosition }}
                      table={table}
                      setFlatSelected={setFlatSelected}
                      virtualRoom={virtualRoom}
                    />
                  );
                })}
          </div>
        </div>
      </LayoutMain>
    </>
  );
};

export default Tables;
