import React from 'react';
import styles from './Heading.module.css';

interface HeadingProps {
  children: React.ReactNode;
}

export function Heading({ children }: HeadingProps) {
  return (
    <h1 className={`${styles.heading} ${styles.classeLegal}`}>
      {children}
    </h1>
  );
}