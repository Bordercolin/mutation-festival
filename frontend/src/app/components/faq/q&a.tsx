import { FaqItem } from "@/types/types";
import styles from "./faq.module.css";

export default function QandA({ item }: { item: FaqItem }) {
  return (
    <li className={styles.faqItem}>
      <button
        className={styles.faqQuestion}
        aria-expanded="false"
        onClick={(e) => {
          const button = e.currentTarget;
          const content = button.nextElementSibling as HTMLElement;
          const isExpanded = button.getAttribute("aria-expanded") === "true";
          button.setAttribute("aria-expanded", (!isExpanded).toString());
          content.style.maxHeight = isExpanded
            ? "0"
            : `${content.scrollHeight}px`;
        }}
      >
        {item.question}
      </button>
      <div className={styles.faqAnswer}>
        <p>{item.answer}</p>
      </div>
    </li>
  );
}
