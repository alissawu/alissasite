import Image from 'next/image';
import Link from 'next/link';
import styles from './min.module.css';
import { projects, writing } from './data';

function Item({ name, desc, href }: { name: string; desc?: string; href: string }) {
  return (
    <li>
      {href ? <a href={href}>{name}</a> : <span>{name}</span>}
      {desc && <span className={styles.desc}> · {desc}</span>}
    </li>
  );
}

export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.head}>
        <Image src="/portrait.png" alt="" width={44} height={73} className={styles.avatar} priority />
        <h1>alissa wu</h1>
      </header>
      <p>i study cs and math at nyu. i&apos;ve spent two summers at visa building agents and agent evals, and before that did nlp research at duke.</p>
      <p>lately i&apos;m reading about mechanistic interpretability and building things i want to exist. i also like nightcore, cats, and light mode.</p>

      <h2>projects</h2>
      <ul className={styles.list}>{projects.filter((p) => p.featured).map((p) => <Item key={p.name} {...p} />)}</ul>
      <Link href="/projects" className={styles.more}>all projects</Link>

      <h2>writing</h2>
      <ul className={styles.list}>{writing.filter((p) => p.featured).map((p) => <Item key={p.name} {...p} />)}</ul>
      <Link href="/writing" className={styles.more}>all writing</Link>

      <footer className={styles.links}>
        <a href="https://github.com/alissawu">github</a>
        <a href="https://linkedin.com/in/alissawu">linkedin</a>
        <a href="https://x.com/alissawu">x</a>
      </footer>
    </main>
  );
}
