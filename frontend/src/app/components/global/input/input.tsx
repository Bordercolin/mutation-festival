import styles from './input.module.css';

interface InputProps {
  label: string;
  id: string;
  inputName: string;
  type: string;
  placeholder: string;
  htmlFor: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  
}

export default function Input({ label, id, inputName, type, placeholder, htmlFor, onChange }: InputProps) {
  return (
    <div className={styles.inputContainer}>
      <label htmlFor={htmlFor}>{label}</label>
      <input
        className={styles.input}
        id={id}
        name={inputName}
        type={type}
        placeholder={placeholder}
        onChange={onChange}
      />
    </div>
  );
}