import NotesClient from "./Notes.client";
import { fetchNotes } from "@/lib/api";

type Props = {
  params: Promise<{ slug: string[] }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const tag = slug[0] === "All" ? undefined : slug[0];
  return {
    title: `${tag} notes`,
    description: `Your ${tag} notes`,
    openGraph: {
      title: `${tag} notes`,
      description: `Your ${tag} notes`,
      // url: `http://localhost:3000/notes/filter/${tag}`,
      images: [
        {
          url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
          width: 1200,
          height: 630,
          alt: `${tag} notes`,
        },
      ],
    },
  };
}

const NotesByCategory = async ({ params }: Props) => {
  const { slug } = await params;
  const tag = slug[0] === "All" ? undefined : slug[0];
  const limit = 12;
  const initialData = await fetchNotes("", 1, limit, tag);
  return <NotesClient initialData={initialData} tag={tag} />;
};

export default NotesByCategory;
