import { faMicrophone, faPlus, faVideo, faPaperPlane as solidPlane } from "@fortawesome/free-solid-svg-icons";

import styles from "./styles.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export type CustomizeInputFieldProps = {
  onSubmit: () => void
  onChange: (text: string) => void
  value: string
  placeHolder?: string
}

export const CustomizeInputField = ({ placeHolder, onSubmit, onChange, value }: CustomizeInputFieldProps) => {
  const handleAlertEvent = () => {
    alert("Function not Implemented")
  }



  return (
    <div className={styles.wrapper}>
      <div className={styles.innerWrapper}>
        <textarea placeholder={placeHolder} onChange={(e) => onChange(e.target.value)} value={value} />
        <div className={styles.bottomWrapper}>
          <div className={styles.iconsWrapper}>
            <FontAwesomeIcon icon={faPlus} className={styles.icons} onClick={handleAlertEvent} />
            <FontAwesomeIcon icon={faMicrophone} className={styles.icons} onClick={handleAlertEvent} />
            <FontAwesomeIcon icon={faVideo} className={styles.icons} onClick={handleAlertEvent} />
          </div>
          <FontAwesomeIcon icon={solidPlane} className={styles.postIcon} onClick={onSubmit} />
        </div>
      </div>
    </div>
  );
};
