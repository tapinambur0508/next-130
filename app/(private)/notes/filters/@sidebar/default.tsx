import Link from "next/link";

import { getTags } from "@/services/tag";

const linkClassName =
  "block rounded-md px-3 py-2 text-neutral-700 transition-colors hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-900";

async function Sidebar() {
  const tags = await getTags();

  return (
    <nav>
      <ul className="flex flex-col gap-1 text-sm">
        <li>
          <Link href="/notes/actions/create" className={linkClassName}>
            Create
          </Link>
        </li>
        <li>
          <Link href="/notes/filters/all" className={linkClassName}>
            All tags
          </Link>
        </li>
        {tags.map((tag) => (
          <li key={tag}>
            <Link href={`/notes/filters/${tag}`} className={linkClassName}>
              {tag}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Sidebar;
