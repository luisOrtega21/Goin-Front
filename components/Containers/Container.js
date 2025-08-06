import HorizontalForm from '../Form/HorizontalForm'
import ImageUploadInput from '../ImageUploadInput/ImageUploadInput'
import CustomList from '../List/CustomList'
import TransferList from '../List/TransferList'
import MasterView from '../MasterView/MasterView'
import Searcher from '../Searcher/Searcher'
import HorizontalLinearStepper from '../Stepper/LinearStepper'
import FullWidthTabs from '../Tabs/categoryTabs'
import GenenicTabs from '../Tabs/GenericTabs'
import TotalCounter from '../TotalCounter/TotalCounter'

export default function Container(props) {

    const resolveItemType = (item, key) => {
        switch (item.type) {
            case "horizontalForm":
                return <HorizontalForm key={key} className={item.className} formClassName={item.formClassName} items={item.formItems} extraItems={item.extraItems} extaItemsFormClassName={item.extaItemsFormClassName} />;
            case "tabs":
                return <Tabs active={item.active} key={key} style={item.style} className={item.className} childrens={item.childrens} items={item.items}></Tabs>;
            case "image":
                return <Image style={item.style} key={key} imageUrl={item.imageUrl} />;
            case "title1":
                return <h1 style={item.style} key={key}> {item.value} </h1>;
            case "title2":
                return <h2 style={item.style} key={key}> {item.value} </h2>;
            case "title3":
                return <h3 style={item.style} key={key}> {item.value} </h3>;
            case "title4":
                return <h4 style={item.style} key={key}> {item.value} </h4>;
            case "title5":
                return <h5 style={item.style} key={key}> {item.value} </h5>;
            case "title6":
                return <h6 style={item.style} key={key}> {item.value} </h6>;
            case "table":
                return <Table style={item.style}
                    headers={item.headers}
                    items={item.items}
                    containerClassName={item.containerClassName}
                    tableClassName={item.tableClassName}
                    tHeadClassName={item.tHeadClassName} key={key}/>;
            case "br":
                return <br key={key}></br>;
            case "paragraph":
                return <p className={item.className} key={key}>{item.value}</p>;
            case "paragraphLine":
                return <><p className={item.className} key={key}>{item.value}</p><hr className={item.lineClassName} /></>;
            case "list":
                return <CustomList items={item.items}
                    classes={item.classes}
                    addCheckbox={item.addCheckbox}
                    listTitle={item.listTitle} key={key}
                />;
            case "transferList":
                return <TransferList itemsLeft={item.itemsLeft}
                    itemsRight={item.itemsRight}
                    classes={item.classes}
                    handleToggle={item.handleToggle}
                    handleCheckedRight={item.handleCheckedRight}
                    handleCheckedLeft={item.handleCheckedLeft}
                    handleAllRight={item.handleAllRight}
                    handleAllLeft={item.handleAllLeft}
                    checked={item.checked}
                    key={key}
                />;
            case "categoryTabs":
                return <FullWidthTabs items={item.items}
                    itemsSelected={item.itemsSelected}
                    itemsGroup={item.itemsGroup}
                    classes={item.classes}
                    handleToggle={item.handleToggle}
                    handleCheckedRight={item.handleCheckedRight}
                    handleCheckedLeft={item.handleCheckedLeft}
                    handleAllRight={item.handleAllRight}
                    handleAllLeft={item.handleAllLeft}
                    handleItemsSelected={item.handleItemsSelected}
                    newIngredients={item.newIngredients}
                    cheked={item.cheked}
                    value={item.value}
                    changeTab={item.changeTab}
                    columns={item.columns}
                    columnsClassName={item.columnsClassName}
                    oldOrders={item.oldOrders}
                    key={key}
                ></FullWidthTabs>
            case "genericTabs":
                return <GenenicTabs
                    data={item.data}
                    productsSearchResults={item.productsSearchResults}
                    handleSelectItem={item.handleSelectItem}
                    itemsSelected={item.itemsSelected}
                    key={key}/>
            case 'button':
                    return <button key={key} className={`${item.className} ${(!item.visible ? 'hidden' : 'block')}`} onClick={item.onClick}>{item.value}</button>
            case "icon":
                return <ButtonIcon  className={item.className}
                                    style={item.style}
                                    name={item.btnName}
                                    icon={item.icon}
                                    handleClick={item.handleClick}
                                    iconStyle={item.iconStyle}
                                    disabled={item.disabled}
                                    right={item.right} 
                                    key={key}></ButtonIcon>
            case "features":
                return <Features    modulesValues={item.objectModules}
                                    handleClick={item.onChange.value}
                                    key={key} >
                        </Features>
            case "fontIcon":
                return <FontIcon    id={item.id}
                                    style={item.iconStyle}
                                    icon={item.icon}
                                    iconClassName={item.iconClassName}
                                    click={item.click}
                                    selected={item.selected}
                                    key={key}></FontIcon>
            case "modal":
                return <Modal   show={item.show}
                                className={item.className}
                                style={item.style}
                                template={item.template}
                                arguments={item.arguments}
                                modalDescription={item.modalDescription}
                                modalTitle={item.modalTitle}
                                containerClasses={item.containerClasses}
                                buttonName={item.buttonName}
                                buttonClassName={item.buttonClassName}
                                buttonStyles={item.buttonStyles}
                                handleClick={item.handleClick}
                                acceptIsActive={item.acceptIsActive}
                                key={key}>
                        </Modal>;
            case "stepper":
                return <HorizontalLinearStepper steps={item.steps} 
                                                step1={item.step1}
                                                step2={item.step2}
                                                step3={item.step3}
                                                lastStep={item.lastStep}
                                                lastStepValue={item.lastStepValue}
                                                error={item.error}
                                                customFunctionInBack={item.customFunctionInBack}
                                                key={key}>
                        </HorizontalLinearStepper>   
            case "totalCounter":
                return <TotalCounter    total={item.total} 
                                        marginDiff={item.marginDiff} 
                                        handleFinalAmount={item.handleFinalAmount} 
                                        className={item.className}
                                        key={key}>
                        </TotalCounter>

            case 'masterView':
                return <MasterView  title={item.title}  
                                    items={item.items}
                                    headers={item.headers} 
                                    pageSize={item.pageSize} 
                                    rowsPerPageOptions={item.rowsPerPageOptions} 
                                    checkboxSelection={item.checkboxSelection} 
                                    disableSelectionOnClick={item.disableSelectionOnClick} 
                                    exportItems={item.exportItems} 
                                    userRole={item.userRole} 
                                    handleAdd={item.handleAdd} 
                                    handleEdit={item.handleEdit}
                                    handleDelete={item.handleDelete}
                                    className={item.className} 
                                    showMobileSlider={item.showMobileSlider} 
                                    showSearcher={item.showSearcher}
                                    customFilters={item.customFilters}
                                    showCustomFooter={item.showCustomFooter}
                                    totalValue={item.totalValue}
                                    showDataGrid={item.showDataGrid}
                                    showTableFormRemission={item.showTableFormRemission}
                                    showTableForm={item.showTableForm}
                                    showRemissionMasterView={item.showRemissionMasterView}
                                    showPurchasesMasterView={item.showPurchasesMasterView}
                                    showPromotionsMasterView={item.showPromotionsMasterView}
                                    isLoading={item.isLoading}
                                    refetchData={item.refetchData}
                                    key={key}>
                        </MasterView>
            case 'searcher':
                return <Searcher
                className={item.className}
                inputClassName={item.inputClassName}
                divClassName={item.divClassName}
                onClick={item.onClick}
                onChange={item.onChange}
                key={key}
                ></Searcher>
            default:
                return <Container   name={item.name} 
                                    items={item.containerItems} 
                                    containerClassName={item.className} 
                                    style={item.style} 
                                    key={key}>
                        </Container>
        }
    }

    return (
        <>
            <div className={props.containerClassName}>
                {props.items?.sort((a, b) => a.order - b.order).map((itm, index) => {
                    return resolveItemType(itm, index)
                    //return <div key={index}>ruben</div>
                })}
            </div>
        </>
    )
}