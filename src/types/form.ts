

export  interface formField {
  id: number;
  label: string;
  type: string;
  placeholder: string;
  value: string;
}


export  interface formData{
    id: number;
    title:string;
    formFields: formField[];
}