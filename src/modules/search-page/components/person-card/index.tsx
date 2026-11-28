import Image from "next/image";
import Link from "next/link";
import { FiUser } from "react-icons/fi";
import { SearchResult } from "../../models";
import { getImageUrl } from "@/utils/helpers/poster-path";
import styles from "./styles.module.scss";

interface PersonCardProps {
  person: SearchResult;
}

const PersonCard = ({ person }: PersonCardProps) => {
  const imageUrl = person.profile_path
    ? getImageUrl(person.profile_path)
    : null;

  return (
    <Link href={`/person/${person.id}`} className={styles.personCard}>
      <div className={styles.personCard__image}>
        {imageUrl ? (
          <Image
            src={getImageUrl(imageUrl)}
            alt={person.name ?? "Person"}
            fill
            // sizes="(max-width: 480px) 44vw, (max-width: 768px) 30vw, (max-width: 1024px) 22vw, 170px"
            className={styles.poster}
            unoptimized
          />
        ) : (
          <div className={styles.personCard__placeholder}>
            <FiUser />
          </div>
        )}
      </div>

      <div className={styles.personCard__info}>
        <h3>{person.name}</h3>

        <p>{person.known_for_department || "Unknown"}</p>
      </div>
    </Link>
  );
};

export default PersonCard;
