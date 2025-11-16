import { useEffect, useRef, useState } from "react";

import type {formData,formField}  from "../types/form.ts";


import {
    updatedForms,
    saveFormData,
    getInitialState
} from "../utils/StorageUtils.ts";

const initialState: formField[] = [
  {id:1, label:"First Name",type:"text", placeholder:"john", value:""},
  {id:2, label:"Last Name",type:"text",placeholder:"doe", value:""},
  {id:3, label:"Email",type:"email",placeholder:"john@goe.com", value:""},
  {id:4, label:"Phone Number",type:"text",placeholder:"2464252550", value:""},
  {id:5, label:"Date of Birth",type:"date",placeholder:"date", value:""}

];

export default function Form (props:{
  formId:number,
  closeFormCB:()=> void}
){
    const [formState, setFormState] = useState<formData>(
      getInitialState(
        {
        id: Number(new Date()),
        title: "",
        formFields: initialState
        },
        props.formId
      )
    );

    const [newField, setNewField] = useState("")

    const ref = useRef<HTMLInputElement>(null);
    
      // const handleInputChange=(id:number, newValue:string)=>{
      //   setFormState(formState.map(field=>
      //     field.id===id ? {...field, value:newValue} : field
      //   ))
      // }
    
      const handleClearForm=()=>{
        setFormState(formState)
      }

      

      useEffect(() => {
        const oldTitle = document.title;
        document.title = "Form Editor";
        ref.current?.focus();
        return () => {
          document.title = oldTitle;
        };
      }, []);

      useEffect(()=>{
        let timeout = setTimeout(()=>{
          saveFormData(formState)
        }, 1000)
        return ()=> clearTimeout(timeout);
      },[formState])
    return (
        <div className='flex flex-col  item-center  '>
          <div className="flex">

            <button
            onClick={props.closeFormCB}
            className="bg-gray-200 text-gray-800 border-2 border-gray-400 rounded-lg p-2 m-2 w-full"
          >
            Close Form
          </button>
          <button
            onClick={handleClearForm}
            className="bg-gray-200 text-gray-800 border-2 border-gray-400 rounded-lg p-2 m-2 w-full"
          >
            Clear Form
          </button>

          <button
            onClick={(_)=> saveFormData(formState)}
            className="bg-gray-200 text-gray-800 border-2 border-gray-400 rounded-lg p-2 m-2 w-full">
            Save Form
          </button>
          </div>
          <input
            ref={ref}
            type="text"
            className="border-2 border-gray-200 rounded-lg p-2 m-2 w-full"
            placeholder="Title"
            value={formState.title}
            onChange={(e) => setFormState({ ...formState, title: e.target.value })}
          />
        {formState.formFields.map((field)=>(
          <div key={field.id} >
            <div className="flex w-full justify-between items-end">
            <span className="w-full text-lg px-2">{field.label}</span>

            <button className="bg-gray-200 text-gray-800 border-2 border-gray-400 rounded-lg p-2 m-2"
              onClick={()=> 
                setFormState((formState)=>{
                    const newField = formState.formFields.filter(item => item.id !== field.id);
                    return {...formState, formFields: newField};
              })}

            >
                Remove

            </button>
            </div>

             <input
            className="border-2 border-gray-200 rounded-lg p-2 m-2 w-full"
            type="text"
            value={field.value}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setFormState((formState) => {
                const updatedFields = formState.formFields.map((item) => {
                  if (item.id === field.id) {
                    return { ...item, value: e.target.value };
                  }
                  return item;
                });
                return {
                  ...formState,
                  formFields: updatedFields,
                };
              })
            }
            placeholder={field.label}
          />

          </div>
        ))}
        <div className="flex w-full justify-between items-end">
        <input
          ref={ref}
          type="text"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setNewField(e.target.value)
          }
          className="border-2 border-gray-200 rounded-lg p-2 m-2 w-full"
          placeholder="Add New Field"
        />

        <button
          className="bg-gray-200 text-gray-800 border-2 border-gray-400 rounded-lg p-2 m-2 w-full"
          onClick={() =>{
            setFormState(()=>{
                return {
                   ...formState,
                    formFields: [
                      ...formState.formFields,
                      { id: Number(new Date()), label: newField, type: "text", placeholder: newField.toLowerCase(), value: newField }
                    ]
                }
              }
            )
            setNewField("");
          }}
        >
          Add Field
        </button>
        <button
          className="bg-gray-200 text-gray-800 border-2 border-gray-400 rounded-lg p-2 m-2 mx-4"
          onClick={() => {
            setFormState((formState) => {
              return {
                ...formState,
                formFields: formState.formFields.map((item) => ({
                  ...item,
                  value: "",
                })),
              };
            });
          }}
        >
          Clear Form
        </button>

      </div>
        
      </div>
    )
}







