import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import { Node, mergeAttributes } from "@tiptap/core";

/** Keeps our layout boxes (callout, crisis, steps, checklist) alive in the editor. */
const BlogBox = Node.create({
  name: "blogBox",
  group: "block",
  content: "block+",
  defining: true,
  addAttributes() {
    return {
      class: {
        default: "blog-callout",
        parseHTML: (el) => (el as HTMLElement).getAttribute("class") || "blog-callout",
      },
    };
  },
  parseHTML() {
    return [
      {
        tag: "div[class]",
        getAttrs: (el) => {
          const cls = (el as HTMLElement).getAttribute("class") || "";
          return /blog-(callout|crisis|steps|checkgrid)/.test(cls) ? { class: cls } : false;
        },
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return ["div", mergeAttributes(HTMLAttributes), 0];
  },
});

/**
 * New post layout markers. Without these, the editor silently deletes them when a post is
 * opened and saved, and the post falls back to the old layout.
 *  - <div data-blog-v2></div>        switches the new layout on
 *  - <section data-highlights>      becomes the "Article highlights" box
 *  - <section data-sources>         becomes the "Sources" list
 */
const BlogV2Marker = Node.create({
  name: "blogV2Marker",
  group: "block",
  atom: true,
  selectable: true,
  parseHTML() {
    return [{ tag: "div[data-blog-v2]" }];
  },
  renderHTML() {
    return ["div", { "data-blog-v2": "" }];
  },
});

const BlogHighlights = Node.create({
  name: "blogHighlights",
  group: "block",
  content: "block+",
  defining: true,
  parseHTML() {
    return [{ tag: "section[data-highlights]" }];
  },
  renderHTML() {
    return ["section", { "data-highlights": "" }, 0];
  },
});

const BlogSources = Node.create({
  name: "blogSources",
  group: "block",
  content: "block+",
  defining: true,
  parseHTML() {
    return [{ tag: "section[data-sources]" }];
  },
  renderHTML() {
    return ["section", { "data-sources": "" }, 0];
  },
});
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Bold, Italic, Strikethrough, Heading1, Heading2, Heading3,
  List, ListOrdered, Quote, Undo, Redo, Link as LinkIcon, Image as ImageIcon, Code, Minus, Pilcrow,
} from "lucide-react";
import { uploadContentMedia } from "./uploadMedia";
import { toast } from "sonner";
import { normalizeBlogHtml } from "@/lib/blogContentNormalizer";

interface Props {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  /** Auto-structure pasted text (headings, steps, bullets). On for blog bodies. */
  smartPaste?: boolean;
  /** Called with FAQs found in pasted text, so they can go into the FAQ builder. */
  onFaqsFound?: (faqs: { question: string; answer: string }[]) => void;
}

const RichTextEditor = ({ value, onChange, placeholder, smartPaste = true, onFaqsFound }: Props) => {
  const editorRef = useRef<any>(null);
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [1, 2, 3] } }),
      Link.configure({ openOnClick: false, HTMLAttributes: { class: "text-primary underline" } }),
      Image,
      Placeholder.configure({ placeholder: placeholder || "Start writing..." }),
      BlogBox,
      BlogV2Marker,
      BlogHighlights,
      BlogSources,
    ],
    content: value || "",
    editorProps: {
      attributes: {
        class:
          "prose prose-sm max-w-none min-h-[300px] focus:outline-none px-4 py-3 [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:text-xl [&_h2]:font-bold [&_h3]:text-lg [&_h3]:font-semibold [&_p]:my-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:border-l-4 [&_blockquote]:border-muted [&_blockquote]:pl-4 [&_blockquote]:italic [&_a]:text-primary [&_a]:underline [&_img]:rounded [&_img]:my-4",
      },
      handlePaste: (_view, event) => {
        if (!smartPaste) return false;
        const data = event.clipboardData;
        if (!data) return false;
        const html = data.getData("text/html");
        const text = data.getData("text/plain");
        const source =
          html ||
          (text
            ? text
                .split(/\n+/)
                .map((l) => l.trim())
                .filter(Boolean)
                .map((l) => `<p>${l.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</p>`)
                .join("")
            : "");
        if (!source) return false;
        const { html: structured, faqs: pastedFaqs } = normalizeBlogHtml(source, { forEditor: true });
        if (!structured && !pastedFaqs.length) return false;
        event.preventDefault();
        if (structured) editorRef.current?.chain().focus().insertContent(structured).run();
        if (pastedFaqs.length && onFaqsFound) {
          onFaqsFound(pastedFaqs);
          toast.success(`Pasted text structured. ${pastedFaqs.length} FAQ(s) moved to the FAQ builder below.`);
        } else {
          toast.success("Pasted text structured automatically");
        }
        return true;
      },
    },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  editorRef.current = editor;


  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || "", { emitUpdate: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, editor]);

  if (!editor) return null;

  const setLink = () => {
    const prev = editor.getAttributes("link").href;
    const url = window.prompt("URL", prev || "https://");
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const addImage = async () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        const url = await uploadContentMedia(file, "blogs");
        editor.chain().focus().setImage({ src: url }).run();
        toast.success("Image inserted");
      } catch (e: any) {
        toast.error(e.message);
      }
    };
    input.click();
  };

  const Btn = ({ onClick, active, title, children }: any) => (
    <Button
      type="button"
      variant={active ? "secondary" : "ghost"}
      size="sm"
      onClick={onClick}
      title={title}
      className="h-8 w-8 p-0"
    >
      {children}
    </Button>
  );

  return (
    <div className="border border-input rounded-md bg-background">
      <div className="flex flex-wrap gap-1 p-2 border-b border-input bg-muted/30">
        <Btn onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} active={editor.isActive("heading", { level: 1 })} title="Heading 1"><Heading1 className="h-4 w-4" /></Btn>
        <Btn onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} active={editor.isActive("heading", { level: 2 })} title="Heading 2"><Heading2 className="h-4 w-4" /></Btn>
        <Btn onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} active={editor.isActive("heading", { level: 3 })} title="Heading 3"><Heading3 className="h-4 w-4" /></Btn>
        <Btn onClick={() => editor.chain().focus().setParagraph().run()} active={editor.isActive("paragraph")} title="Paragraph"><Pilcrow className="h-4 w-4" /></Btn>
        <div className="w-px bg-border mx-1" />
        <Btn onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive("bold")} title="Bold"><Bold className="h-4 w-4" /></Btn>
        <Btn onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive("italic")} title="Italic"><Italic className="h-4 w-4" /></Btn>
        <Btn onClick={() => editor.chain().focus().toggleStrike().run()} active={editor.isActive("strike")} title="Strikethrough"><Strikethrough className="h-4 w-4" /></Btn>
        <Btn onClick={() => editor.chain().focus().toggleCode().run()} active={editor.isActive("code")} title="Inline code"><Code className="h-4 w-4" /></Btn>
        <div className="w-px bg-border mx-1" />
        <Btn onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive("bulletList")} title="Bullet list"><List className="h-4 w-4" /></Btn>
        <Btn onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive("orderedList")} title="Numbered list"><ListOrdered className="h-4 w-4" /></Btn>
        <Btn onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive("blockquote")} title="Quote"><Quote className="h-4 w-4" /></Btn>
        <Btn onClick={() => editor.chain().focus().setHorizontalRule().run()} title="Divider"><Minus className="h-4 w-4" /></Btn>
        <div className="w-px bg-border mx-1" />
        <Btn onClick={setLink} active={editor.isActive("link")} title="Link"><LinkIcon className="h-4 w-4" /></Btn>
        <Btn onClick={addImage} title="Image"><ImageIcon className="h-4 w-4" /></Btn>
        <div className="w-px bg-border mx-1" />
        <Btn onClick={() => editor.chain().focus().undo().run()} title="Undo"><Undo className="h-4 w-4" /></Btn>
        <Btn onClick={() => editor.chain().focus().redo().run()} title="Redo"><Redo className="h-4 w-4" /></Btn>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
};

export default RichTextEditor;