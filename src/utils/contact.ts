export interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const initialFormData: FormData = {
  name: '',
  email: '',
  subject: '',
  message: ''
};

export const handleFormSubmit = (formData: FormData) => {
  // Handle form submission here
  console.log('Form submitted:', formData);
  // In a real application, you would send this data to your backend
};