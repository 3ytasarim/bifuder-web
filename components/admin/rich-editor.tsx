"use client";

import { useRef, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import TiptapImage from "@tiptap/extension-image";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Heading3,
  Heading4,
  Link2,
  Undo,
  Redo,
  ImagePlus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { clientDosyaYukle } from "@/lib/storage/client-upload";
import { gorselSikistir } from "@/lib/image-compress";

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function RichEditor({ value, onChange, placeholder }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [yukleniyor, setYukleniyor] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [3, 4] },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-bifuder-navy underline",
        },
      }),
      TiptapImage.configure({
        HTMLAttributes: {
          class: "rounded-lg max-w-full h-auto my-4",
        },
      }),
    ],
    content: value,
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: "prose-content focus:outline-none",
      },
    },
  });

  async function handleResimSec(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !editor) return;

    setYukleniyor(true);
    try {
      const sikistirilmis = await gorselSikistir(file);
      const url = await clientDosyaYukle(sikistirilmis, "haberler");
      if (url) {
        editor.chain().focus().setImage({ src: url }).run();
      } else {
        alert("Görsel yüklenemedi. Lütfen tekrar deneyin.");
      }
    } catch (err) {
      console.error("Editör görsel yükleme hatası:", err);
      alert("Görsel yüklenirken bir hata oluştu.");
    } finally {
      setYukleniyor(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  if (!editor) return null;

  const ToolBtn = ({
    onClick,
    aktif,
    icon: Icon,
    title,
  }: {
    onClick: () => void;
    aktif?: boolean;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
  }) => (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={cn(
        "p-1.5 rounded hover:bg-bifuder-cream transition-colors",
        aktif && "bg-bifuder-navy text-white hover:bg-bifuder-navy-dark hover:text-white"
      )}
    >
      <Icon className="h-4 w-4" />
    </button>
  );

  return (
    <div className="border border-input rounded-md bg-white">
      <div className="flex flex-wrap items-center gap-1 p-2 border-b bg-gray-50">
        <ToolBtn onClick={() => editor.chain().focus().toggleBold().run()} aktif={editor.isActive("bold")} icon={Bold} title="Kalın" />
        <ToolBtn onClick={() => editor.chain().focus().toggleItalic().run()} aktif={editor.isActive("italic")} icon={Italic} title="İtalik" />
        <span className="w-px h-5 bg-gray-300 mx-1" />
        <ToolBtn onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} aktif={editor.isActive("heading", { level: 3 })} icon={Heading3} title="Başlık 3" />
        <ToolBtn onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()} aktif={editor.isActive("heading", { level: 4 })} icon={Heading4} title="Başlık 4" />
        <span className="w-px h-5 bg-gray-300 mx-1" />
        <ToolBtn onClick={() => editor.chain().focus().toggleBulletList().run()} aktif={editor.isActive("bulletList")} icon={List} title="Liste" />
        <ToolBtn onClick={() => editor.chain().focus().toggleOrderedList().run()} aktif={editor.isActive("orderedList")} icon={ListOrdered} title="Sıralı Liste" />
        <span className="w-px h-5 bg-gray-300 mx-1" />
        <ToolBtn
          onClick={() => {
            const url = window.prompt("URL girin:", editor.getAttributes("link").href || "https://");
            if (url === null) return;
            if (url === "") {
              editor.chain().focus().extendMarkRange("link").unsetLink().run();
              return;
            }
            editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
          }}
          aktif={editor.isActive("link")}
          icon={Link2}
          title="Bağlantı"
        />
        <span className="w-px h-5 bg-gray-300 mx-1" />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={yukleniyor}
          title="Resim Ekle"
          className="p-1.5 rounded hover:bg-bifuder-cream transition-colors disabled:opacity-50"
        >
          <ImagePlus className="h-4 w-4" />
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleResimSec}
          className="hidden"
        />
        <span className="w-px h-5 bg-gray-300 mx-1" />
        <ToolBtn onClick={() => editor.chain().focus().undo().run()} icon={Undo} title="Geri Al" />
        <ToolBtn onClick={() => editor.chain().focus().redo().run()} icon={Redo} title="Yinele" />
      </div>
      {yukleniyor && (
        <div className="px-3 py-1.5 bg-bifuder-blue/10 text-bifuder-blue text-xs border-b">
          Görsel yükleniyor, lütfen bekleyin...
        </div>
      )}
      <EditorContent editor={editor} placeholder={placeholder} className="min-h-[250px]" />
    </div>
  );
}
