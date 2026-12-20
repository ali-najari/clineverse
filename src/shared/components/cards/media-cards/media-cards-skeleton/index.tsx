import Skeleton from "@/shared/components/skeleton";

import cardStyles from "../styles.module.scss";
import styles from "./styles.module.scss";


const MediaCardSkeleton = () => {
  return (
    <div className={`${cardStyles.card} ${styles.static}`} aria-hidden="true">
      <div className={cardStyles.posterWrapper}>
        <Skeleton decorative height="100%" borderRadius={0} />
      </div>

      <div className={cardStyles.cardInfo}>
        <div className={styles.title}>
          <Skeleton decorative width="85%" height={14} borderRadius="5px" />
        </div>

        <Skeleton decorative width="35%" height={11} borderRadius="5px" />
      </div>
    </div>
  );
};

export default MediaCardSkeleton;
