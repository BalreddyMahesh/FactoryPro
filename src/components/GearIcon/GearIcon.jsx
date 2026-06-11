import styles from "./GearIcon.module.css";

export default function GearIcon() {
  return (
    <div className={styles.logo}>
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className={styles.ray}
          style={{
            transform: `translate(-50%, -100%) rotate(${i * 30}deg)`,
          }}
        />
      ))}

      <div className={styles.center}></div>
    </div>
  );
}
