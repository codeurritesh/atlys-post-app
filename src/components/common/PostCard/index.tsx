import { faComment, faHeart, faPaperPlane, faUser } from "@fortawesome/free-regular-svg-icons";
import styles from "./styles.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { getMinutesAgo } from "../../../utils";

export type PostCardData = {
  authorName: string;
  text: string
  date?: string
};

export type PostCardProps = PostCardData

export const PostCard = ({ authorName, text, date }: PostCardProps) => {

  const handleAlertEvent = () => {
    alert("Function not Implemented")
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.innerWrapper}>

        <div className={styles.topSection}>
          <FontAwesomeIcon icon={faUser} className={styles.profileIcon} />
          <div className={styles.authorCard}>
            <h5>{authorName}</h5>
            <p>{getMinutesAgo(date)}</p>
          </div>
        </div>
        <p>{text}</p>
      </div>
      <div className={styles.iconsWrapper}>
        <FontAwesomeIcon icon={faHeart} className={styles.icons} onClick={handleAlertEvent} />
        <FontAwesomeIcon icon={faComment} className={styles.icons} onClick={handleAlertEvent} />
        <FontAwesomeIcon icon={faPaperPlane} className={styles.icons} onClick={handleAlertEvent} />
      </div>

    </div>
  );
};
