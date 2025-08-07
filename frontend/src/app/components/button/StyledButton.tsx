import styles from './styledButton.module.css';

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
};

export default function StyledButton({ children, onClick  }: Props) {
  return (
    <div> 
      <button onClick={onClick} className={styles.button}>{children}</button>
    </div>
  );
}
