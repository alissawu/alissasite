import Link from 'next/link';
import styles from '../min.module.css';
import { projects } from '../data';

function Item({ name, desc, href }: { name: string; desc?: string; href: string }) {
  return (
    <li>
      {href ? <a href={href}>{name}</a> : <span>{name}</span>}
      {desc && <span className={styles.desc}> · {desc}</span>}
    </li>
  );
}

export default function Page() {
  return (
    <main className={styles.page}>
      <Link href="/" className={styles.back}>alissa wu</Link>
      <h2>projects</h2>
      <ul className={styles.list}>{projects.map((p) => <Item key={p.name} {...p} />)}</ul>
    </main>
  );
}
