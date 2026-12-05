import Image from "next/image";
import Link from "next/link";
import { FiUser } from "react-icons/fi";

import { PersonSearchResult } from "../../models";
import { getImageUrl } from "@/utils/helpers/poster-path";

import styles from "./styles.module.scss";

interface PersonCardProps {
  person: PersonSearchResult;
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
            src={imageUrl}
            alt={person.name ?? "Person"}
            fill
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
        <h3>{person.name ?? "Unknown"}</h3>

        <p>{person.known_for_department || "Unknown"}</p>
      </div>
    </Link>
  );
};

export default PersonCard;
