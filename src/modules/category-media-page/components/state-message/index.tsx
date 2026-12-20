import styles from "./styles.module.scss";

interface StateMessageProps {
  title: string;
  description: string;
  onRetry?: () => void;
  retryLabel?: string;
}

const StateMessage = ({
  title,
  description,
  onRetry,
  retryLabel = "Try Again",
}: StateMessageProps) => {
  return (
    <div className={styles.state}>
      <h2 className={styles.state__title}>{title}</h2>

      <p className={styles.state__description}>{description}</p>

      {onRetry && (
        <button
          type="button"
          className={styles.state__button}
          onClick={onRetry}
        >
          {retryLabel}
        </button>
      )}
    </div>
  );
};

export default StateMessage;
