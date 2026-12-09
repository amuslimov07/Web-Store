"use client";

import { useState } from "react";
import styles from "./Accordion.module.css";

type AccordionItem = {
  title: string;
  children: React.ReactNode;
};

type Props = {
  items: AccordionItem[];
  allowMultiple?: boolean;
};

export default function Accordion({ items, allowMultiple = false }: Props) {
  const [activeItems, setActiveItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setActiveItems((prev) => {
      if (prev.includes(index)) {
        return prev.filter((item) => item !== index);
      }

      if (!allowMultiple) {
        return [index];
      }

      return [...prev, index];
    });
  };

  return (
    <div className={styles.accordion}>
      {items.map((item, index) => {
        const isActive = activeItems.includes(index);

        return (
          <div
            className={`${styles.accordionItem} ${
              isActive ? styles.active : ""
            }`}
            key={item.title}
          >
            <button
              type="button"
              className={styles.accordionTrigger}
              onClick={() => toggleItem(index)}
              aria-expanded={isActive}
            >
              <span className={styles.accordionTitle}>{item.title}</span>

              <span className={styles.accordionIcon}>
                {isActive ? "-" : "+"}
              </span>
            </button>

            <div className={styles.accordionContent}>{item.children}</div>
          </div>
        );
      })}
    </div>
  );
}
