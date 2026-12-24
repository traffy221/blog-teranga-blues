'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { FileText, Folder, Home, BookOpen, User, Layers } from 'lucide-react';
import { slugify } from '@/lib/utils';

interface PostItem {
  slug: string;
  title: string;
  category: string;
  tags: string[];
  date: string;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [posts, setPosts] = useState<PostItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    const onCustomOpen = () => setOpen(true);

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-command-palette', onCustomOpen);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-command-palette', onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (!open || loaded) return;

    fetch('/api/posts')
      .then((res) => (res.ok ? res.json() : []))
      .then((data: unknown) => {
        if (Array.isArray(data)) {
          setPosts(data as PostItem[]);
        }
        setLoaded(true);
      })
      .catch(() => {
        setLoaded(true);
      });
  }, [open, loaded]);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      counts.set(post.category, (counts.get(post.category) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [posts]);

  const handleSelect = useCallback((callback: () => void) => {
    setOpen(false);
    callback();
  }, []);

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title="Recherche — Téranga Blues"
      description="Chercher un texte ou une rubrique, ou aller à une page"
      className="top-[12vh] translate-y-0 rounded-md bg-popover shadow-2xl"
    >
      <CommandInput
        placeholder="Titre, rubrique ou thème"
        className="text-base"
      />
      <CommandList>
        <CommandEmpty className="py-8 text-center text-sm text-muted-foreground">
          Aucun résultat. Essayez un mot plus court.
        </CommandEmpty>

        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => handleSelect(() => router.push('/'))}>
            <Home className="mr-2 h-4 w-4" />
            <span>Accueil</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => router.push('/blog'))}>
            <BookOpen className="mr-2 h-4 w-4" />
            <span>Tous les textes</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => router.push('/categories'))}>
            <Layers className="mr-2 h-4 w-4" />
            <span>Rubriques</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => router.push('/about'))}>
            <User className="mr-2 h-4 w-4" />
            <span>À propos et contact</span>
          </CommandItem>
        </CommandGroup>

        {posts.length > 0 && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Textes">
              {posts.map((post) => (
                <CommandItem
                  key={post.slug}
                  value={`${post.title} ${post.category} ${post.tags.join(' ')}`}
                  onSelect={() =>
                    handleSelect(() =>
                      router.push(`/blog/${encodeURIComponent(post.slug)}`)
                    )
                  }
                >
                  <FileText className="mr-2 h-4 w-4 shrink-0" />
                  <div className="flex flex-col min-w-0">
                    <span className="truncate font-medium">{post.title}</span>
                    <span className="text-xs text-muted-foreground">{post.category}</span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}

        {categories.length > 0 && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Rubriques">
              {categories.map((category) => (
                <CommandItem
                  key={category.name}
                  value={category.name}
                  onSelect={() =>
                    handleSelect(() =>
                      router.push(`/blog?category=${encodeURIComponent(slugify(category.name))}`)
                    )
                  }
                >
                  <Folder className="mr-2 h-4 w-4 shrink-0" />
                  <span>{category.name}</span>
                  <span className="ml-auto text-xs text-muted-foreground">
                    {category.count}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}
      </CommandList>
    </CommandDialog>
  );
}
