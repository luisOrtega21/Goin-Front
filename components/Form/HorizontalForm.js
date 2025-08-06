import InputControl from './InputControl';
import InputDate from './InputDate';
import InputDateTime from './InputDateTime';
import InputNumber from './InputNumber';
import InputSelect from './InputSelect';
import InputTextArea from './InputTextArea';
import InputCurrency from './InputCurrency';
import ImageUploadInput from '../ImageUploadInput/ImageUploadInput';
import InputQuantity from './InputQuantity';
import InputAutoComplete from './InputAutocomplete';
import InputCheckBox from './InputCheckBox';
import InputTime from './inputTime';
import InputSelectMultiple from './InputSelectMultiple';
import InputCard from './InputCard';
import InputRadioButton from './InputRadioButton';
import ImageHorizontalForm from './ImageHorizontalForm'
import NumberFormat from 'react-number-format';
import InputCurrencyMaterialUi from './InputCurrencyMaterialUi';
import InputColorPicker from './InputColorPicker';

export default function HorizontalForm (props){

    const resolveItemType = (item,index) => {
        
        switch(item.type){
            case "description": 
                return <p className={item.className} key={index}>{item.value}</p>
            case "card": 
                return <InputCard   inputContainerClassName={item.inputContainerClassName}
                                    controlClasses={item.controlClasses}
                                    labelText={item.labelText}
                                    inputClassName = {item.inputClassName}
                                    name={item.name}
                                    value={item.value?.value}
                                    error={item.error?.value}
                                    onChange={item.onChange?.value}
                                    onBlur={item.onBlur?.value}
                                    required={item.required?.value}
                                    readOnly={item.readOnly}
                                    adornment={item.adornment}
                                    ref={item.ref}
                                    placeholder={item.placeholder}
                                    position={item.adornment?.position}
                                    helperText={item.helperText?.value}
                                    maxLength={item.maxLength}
                                    type={item.type}
                                    key={index}></InputCard>
            case "text": 
                return <InputControl inputContainerClassName={item.inputContainerClassName}
                                    controlClasses={item.controlClasses}
                                    labelText={item.labelText}
                                    inputClassName = {item.inputClassName}
                                    onlyLetters={item.onlyLetters}
                                    name={item.name}
                                    value={item.value?.value}
                                    error={item.error?.value}
                                    onChange={item.onChange?.value}
                                    onBlur={item.onBlur?.value}
                                    required={item.required?.value}
                                    readOnly={item.readOnly}
                                    adornment={item.adornment}
                                    ref={item.ref}
                                    placeholder={item.placeholder}
                                    position={item.adornment?.position}
                                    helperText={item.helperText?.value}
                                    maxLength={item.maxLength}
                                    type={item.type}
                                    key={index}
                                    disabled={item.disabled}
                        />
            case "number":
                return <InputNumber inputContainerClassName={item.inputContainerClassName}
                                    labelText={item.labelText}
                                    inputClassName = {item.inputClassName}
                                    controlClasses={item.controlClasses}
                                    name={item.name}
                                    value={item.value?.value}
                                    error={item.error?.value}
                                    onChange={item.onChange?.value}
                                    onBlur={item.onBlur?.value}
                                    required={item.required?.value}
                                    readOnly={item.readOnly}
                                    adornment={item.adornment}
                                    position={item.adornment?.position}
                                    helperText={item.helperText?.value}
                                    placeholder={item.placeholder}
                                    minLength={item.minLength}
                                    maxLength={item.maxLength}
                                    type={item.type}
                                    max={item.max}
                                    min={item.min}
                                    key={index} />                         
            break;
            case "textarea":
                return <InputTextArea   inputContainerClassName={item.inputContainerClassName}
                                        labelText={item.labelText}
                                        name={item.name}
                                        value={item.value?.value}
                                        error={item.error?.value}
                                        onChange={item.onChange?.value}
                                        onBlur={item.onBlur?.value}
                                        required={item.required?.value}
                                        adornment={item.adornment}
                                        position={item.adornment?.position}
                                        helperText={item.helperText?.value}
                                        placeholder={item.placeholder}
                                        type={item.type}
                                        minRows={item.minRows}
                                        maxRows={item.maxRows}
                                        aria-label={item.labelText}
                                        key={index}
                                        />
            case "file": 
                return <InputFile labelText={item.labelText}
                                  labelClassName={item.labelClassName}
                                  inputClassName={item.inputClassName} 
                                  //onChange = {item.onChange?.value}
                                  value={item.value?.value}
                                  name={item.name}
                                  friendlyName={item.friendlyName}
                                  required={item.required} 
                                  key={index}/>;
            case "select": 
                return <InputSelect inputContainerClassName={item.inputContainerClassName}
                                    labelClassName={item.labelClassName}
                                    controlClasses={item.controlClasses}
                                    labelText={item.labelText}
                                    name={item.name}
                                    value={(item.value?.id)?item.value.id:item.value}
                                    error={item.error?.value}
                                    onChange={item.onChange?.value}
                                    onBlur={item.onBlur?.value}
                                    required={item.required?.value}
                                    readOnly={item.readOnly}
                                    adornment={item.adornment}
                                    position={item.adornment?.position}
                                    helperText={item.helperText?.value}
                                    type={item.type}
                                    options={item.options}
                                    handleId={item.handleId}
                                    key={index}
                        />
                        case "selectMultiple": 
                return <InputSelectMultiple inputContainerClassName={item.inputContainerClassName}
                                    labelClassName={item.labelClassName}
                                    controlClasses={item.controlClasses}
                                    labelText={item.labelText}
                                    name={item.name}
                                    value={(item.value?.id)?item.value.id:item.value}
                                    error={item.error?.value}
                                    onChange={item.onChange}
                                    onBlur={item.onBlur?.value}
                                    required={item.required?.value}
                                    readOnly={item.readOnly}
                                    adornment={item.adornment}
                                    position={item.adornment?.position}
                                    helperText={item.helperText?.value}
                                    type={item.type}
                                    options={item.options}
                                    handleId={item.handleId}
                                    previewMessage={item.previewMessage}
                                    defaultPreviewMessage={item.defaultPreviewMessage}
                                    key={index}
                        />
            case "date": 
                    return <InputDate 
                            disabled={item.disabled}
                            controlClasses={item.controlClasses}
                            inputContainerClassName={item.inputContainerClassName}
                            labelText={item.labelText}
                            name={item.name}
                            value={item.value?.value}
                            error={item.error?.value}
                            onChange={item.onChange?.value}
                            onBlur={item.onBlur?.value}
                            required={item.required?.value}
                            adornment={item.adornment}
                            position={item.adornment?.position}
                            helperText={item.helperText?.value}
                            type={item.type}
                            options={item.options}
                            variant={item.variant}
                            inputVariant={item.inputVariant}
                            format={item.format}
                            disableFuture={item.disableFuture}
                            minDate={item.minDate}
                            maxDate={item.maxDate}
                            minDateMessage={item.minDateMessage}
                            maxDateMessage={item.maxDateMessage}
                            key={index}
                    />
                    case "dateTime": 
                    return <InputDateTime 
                            disabled={item.disabled}
                            controlClasses={item.controlClasses}
                            inputContainerClassName={item.inputContainerClassName}
                            labelClassName={item.labelClassName}
                            labelText={item.labelText}
                            name={item.name}
                            value={item.value?.value}
                            error={item.error}
                            onChange={item.onChange?.value}
                            onBlur={item.onBlur?.value}
                            required={item.required?.value}
                            adornment={item.adornment}
                            position={item.adornment?.position}
                            helperText={item.helperText?.value}
                            type={item.type}
                            options={item.options}
                            variant={item.variant}
                            inputVariant={item.inputVariant}
                            format={item.format}
                            disableFuture={item.disableFuture}
                            disablePast={item.disablePast}
                            minDate={item.minDate}
                            maxDate={item.maxDate}
                            minDateMessage={item.minDateMessage}
                            key={index}
                    />
                    case "time": 
                    return <InputTime 
                            disabled={item.disabled}
                            controlClasses={item.controlClasses}
                            inputContainerClassName={item.inputContainerClassName}
                            labelText={item.labelText}
                            name={item.name}
                            value={item.value?.value}
                            error={item.error?.value}
                            onChange={item.onChange?.value}
                            onBlur={item.onBlur?.value}
                            required={item.required?.value}
                            adornment={item.adornment}
                            position={item.adornment?.position}
                            helperText={item.helperText?.value}
                            type={item.type}
                            options={item.options}
                            variant={item.variant}
                            inputVariant={item.inputVariant}
                            format={item.format}
                            disableFuture={item.disableFuture}
                            maxDate={item.maxDate}
                            key={index}
                    />
            case "tel": 
                return <InputTel labelText={item.labelText}
                                 labelClassName={item.labelClassName}
                                 inputClassName={item.inputClassName}
                                 inputContainerClassName = {item.inputContainerClassName}
                                 required={item.required}
                                 //onChange = {item.onChange?.value}
                                 //onBlur = {item.onBlur?.value}
                                 value={item.value?.value}
                                 name={item.name}
                                 friendlyName={item.friendlyName}
                                 validations= {item.validations}
                                 displayError={item.displayError}
                                 errorToShow={item.errorToShow} 
                                 key={index}/>;
            case "color": 
                return <InputColor labelText={item.labelText}
                                   labelClassName={item.labelClassName}
                                   inputClassName={item.inputClassName}
                                   //onChange = {item.onChange?.value}
                                   value={item.value?.value}
                                   name={item.name}
                                   friendlyName={item.friendlyName}
                                   required={item.required}  key={index}/>;
            case "email": 
                return <InputEmail  labelText={item.labelText}
                                    labelClassName={item.labelClassName}
                                    inputClassName={item.inputClassName}
                                    inputContainerClassName = {item.inputContainerClassName}
                                    name={item.name}
                                    friendlyName={item.friendlyName}
                                    //onChange = {item.onChange?.value}
                                    //onBlur = {item.onBlur?.value}
                                    value={item.value?.value}
                                    required={item.required}
                                    validations= {item.validations}
                                    displayError={item.displayError}
                                    errorToShow={item.errorToShow}  key={index}/>; 
            case "currency": 
                return <InputCurrency   inputContainerClassName={item.inputContainerClassName}
                                        controlClasses={item.controlClasses}
                                        labelText={item.labelText}
                                        inputClassName = {item.inputClassName}
                                        name={item.name}
                                        value={item.value?.value}
                                        error={item.error?.value}
                                        onChange={item.onChange?.value}
                                        onBlur={item.onBlur?.value}
                                        required={item.required?.value}
                                        readOnly={item.readOnly}
                                        adornment={item.adornment}
                                        ref={item.ref}
                                        placeholder={item.placeholder}
                                        position={item.adornment?.position}
                                        helperText={item.helperText?.value}
                                        maxLength={item.maxLength}
                                        prefix={item.prefix}
                                        type={item.type}
                                        onClick={item.onClick}
                                        key={index}
                                        />
            case "currencyMaterialUi": 
                return <InputCurrencyMaterialUi   inputContainerClassName={item.inputContainerClassName}
                                                                controlClasses={item.controlClasses}
                                                                labelText={item.labelText}
                                                                inputClassName = {item.inputClassName}
                                                                name={item.name}
                                                                onClick={item.onClick}
                                                                value={item.value?.value}
                                                                error={item.error?.value}
                                                                onChange={item.onChange?.value}
                                                                onBlur={item.onBlur}
                                                                required={item.required?.value}
                                                                readOnly={item.readOnly}
                                                                adornment={item.adornment}
                                                                ref={item.ref}
                                                                placeholder={item.placeholder}
                                                                position={item.adornment?.position}
                                                                helperText={item.helperText?.value}
                                                                maxLength={item.maxLength}
                                                                prefix={item.prefix}
                                                                type={item.type} 
                                                                key={index}/>                            
            case "checkBox":
                return <InputCheckBox
                inputContainerClassName={item.inputContainerClassName}
                                        controlClasses={item.controlClasses}
                                        labelText={item.labelText}
                                        inputClassName = {item.inputClassName}
                                        labelClassName = {item.labelClassName}
                                        name={item.name}
                                        onChange={item.onChange?.value}
                                        onBlur={item.onBlur?.value}
                                        required={item.required?.value}
                                        readOnly={item.readOnly}
                                        adornment={item.adornment}
                                        ref={item.ref}
                                        placeholder={item.placeholder}
                                        position={item.adornment?.position}
                                        helperText={item.helperText?.value}
                                        maxLength={item.maxLength}
                                        
                checked={item.value}
                key={index}
                >
                
                </InputCheckBox>;
            case 'inputQuantity':
                return <InputQuantity inputContainerClassName={item.inputContainerClassName}
                controlClasses={item.controlClasses}
                labelText={item.labelText}
                inputClassName = {item.inputClassName}
                name={item.name}
                value={item.value?.value}
                error={item.error?.value}
                onChange={item.onChange?.value}
                onBlur={item.onBlur?.value}
                required={item.required?.value}
                readOnly={item.readOnly}
                adornment={item.adornment}
                ref={item.ref}
                placeholder={item.placeholder}
                position={item.adornment?.position}
                helperText={item.helperText?.value}
                maxLength={item.maxLength}
                type={item.type}
                key={index}></InputQuantity>
            case 'imageUploadInput':
                return <ImageUploadInput btnText={item.btnText} formikSetter={item.formikSetter} className={item.className} name={item.name} onChange={item.onChange}  id={item.id} acceptedFiles={item.acceptedFiles} key={index}></ImageUploadInput>
            case 'inputAutoComplete':
                return <InputAutoComplete options={item.options} getOptionLabel={item.getOptionLabel} onBlur={item.onBlur} inputWidth={item.inputWidth} isOptionEqualToValue={item.isOptionEqualToValue?.value} inputContainerClassName={item.inputContainerClassName} labelText={item.labelText} value={item.value} onChange={item.onChange} variant={item.variant} key={index}></InputAutoComplete>
                case 'radioButton':
                    return <InputRadioButton options={item.options} labelText={item.labelText} value={item.value} onChange={item.onChange} variant={item.variant} row={item.row} inputContainerClassName={item.inputContainerClassName} key={index}></InputRadioButton>                                                        
          
          case 'image':
              return <ImageHorizontalForm src={item.src} className={item.className} imgContainer={item.imgContainer} height={item.height} width={item.width} key={index} ></ImageHorizontalForm>
         case 'colorPicker':
             return <InputColorPicker labelText={item.labelText} labelClassName={item.labelClassName} color={item.value} onChange={item.onChange} swatch={item.swatch} popOver={item.popOver} cover={item.cover} textClassName={item.textClassName} key={index}></InputColorPicker>
              default: 
                return <InputControl inputContainerClassName={item.inputContainerClassName}
                labelText={item.labelText}
                name={item.name}
                value={item.value?.value}
                error={item.error?.value}
                onChange={item.onChange?.value}
                onBlur={item.onBlur?.value}
                required={item.required?.value}
                adornment={item.adornment}
                position={item.adornment?.position}
                helperText={item.helperText?.value}
                radioOptions={item.radioOptions}
                type={item.type} key={index}/>
        }
    }

    
    return (
        
        <div className={props.className}>
            <form onSubmit={props.onSubmit} className={props.formClassName?props.formClassName:'flex flex-col items-center w-full md:flex-row flex-wrap'}>
                {props.items?.sort((a, b) => a.order - b.order).map( (itm,index) => (
                    resolveItemType(itm,index)
                ))} 
                
            </form>
            {props.extraItems?<form className={props.extaItemsFormClassName}>
                {props.extraItems?.sort((a, b) => a.order - b.order).map( (itm,index) => (
                    resolveItemType(itm,index)
                ))}
            </form>:null}
        </div>
    )
}