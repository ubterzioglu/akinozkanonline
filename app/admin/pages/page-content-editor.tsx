"use client";

import { useActionState, useEffect, useState } from "react";

import {
  adminInputClass,
  adminPanelClass,
  adminPrimaryButtonClass,
  adminSmallButtonClass,
  adminSmallDangerButtonClass,
  adminTextareaClass
} from "@/app/admin/_components/form-classes";
import { FlashBanner } from "@/app/admin/_components/flash-banner";
import { fieldLabel } from "@/app/admin/_components/field-labels";
import { blankContent, isLinkField } from "@/lib/content-shape";
import type { ContentNode, PageEditorState } from "@/types/page-content";

interface PageContentEditorProps {
  initialContent: ContentNode;
  template: ContentNode;
  action: (state: PageEditorState, formData: FormData) => Promise<PageEditorState>;
}

interface NodeEditorProps {
  node: ContentNode;
  template: ContentNode;
  fieldKey: string;
  path: string;
  label: string;
  onChange: (next: ContentNode) => void;
}

function moveItem(items: readonly ContentNode[], from: number, to: number): ContentNode[] {
  const next = [...items];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}

function describeItem(item: ContentNode, index: number): string {
  if (typeof item === "string" || Array.isArray(item)) {
    return `Öğe ${index + 1}`;
  }
  const text = Object.values(item).find((value): value is string => typeof value === "string" && value.length > 0);
  return text ?? `Yeni öğe ${index + 1}`;
}

function ItemControls({
  index,
  count,
  name,
  onMove,
  onRemove
}: Readonly<{
  index: number;
  count: number;
  name: string;
  onMove: (to: number) => void;
  onRemove: () => void;
}>) {
  return (
    <div className="flex flex-wrap gap-1.5">
      <button
        type="button"
        className={`${adminSmallButtonClass} disabled:opacity-40`}
        disabled={index === 0}
        onClick={() => onMove(index - 1)}
        aria-label={`Yukarı taşı: ${name}`}
      >
        Yukarı
      </button>
      <button
        type="button"
        className={`${adminSmallButtonClass} disabled:opacity-40`}
        disabled={index === count - 1}
        onClick={() => onMove(index + 1)}
        aria-label={`Aşağı taşı: ${name}`}
      >
        Aşağı
      </button>
      <button type="button" className={adminSmallDangerButtonClass} onClick={onRemove} aria-label={`Kaldır: ${name}`}>
        Kaldır
      </button>
    </div>
  );
}

function TextEditor({ node, fieldKey, path, label, onChange }: Readonly<NodeEditorProps & { node: string }>) {
  const isLong = !isLinkField(fieldKey) && node.length > 70;

  return isLong ? (
    <textarea
      id={path}
      aria-label={label}
      value={node}
      rows={Math.min(8, Math.ceil(node.length / 90) + 1)}
      maxLength={3000}
      onChange={(event) => onChange(event.target.value)}
      className={adminTextareaClass}
    />
  ) : (
    <input
      id={path}
      type={isLinkField(fieldKey) ? "url" : "text"}
      aria-label={label}
      value={node}
      maxLength={3000}
      onChange={(event) => onChange(event.target.value)}
      className={adminInputClass}
    />
  );
}

function ListEditor({ node, template, fieldKey, path, label, onChange }: Readonly<NodeEditorProps & { node: ContentNode[] }>) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const itemTemplate = Array.isArray(template) ? template[0] : undefined;
  const replaceAt = (index: number, next: ContentNode) =>
    onChange(node.map((item, position) => (position === index ? next : item)));

  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-semibold text-ink">
        {label} <span className="font-normal text-ink/55">({node.length})</span>
      </legend>
      <ol className="space-y-2.5">
        {node.map((item, index) => {
          const name = `${label} ${index + 1}`;
          const itemPath = `${path}.${index}`;
          const controls = (
            <ItemControls
              index={index}
              count={node.length}
              name={name}
              onMove={(to) => {
                setOpenIndex(to);
                onChange(moveItem(node, index, to));
              }}
              onRemove={() => {
                setOpenIndex(null);
                onChange(node.filter((_, position) => position !== index));
              }}
            />
          );

          return typeof item === "string" ? (
            <li key={index} className="flex flex-col gap-2 sm:flex-row sm:items-start">
              <div className="min-w-0 flex-1">
                <TextEditor
                  node={item}
                  template=""
                  fieldKey={fieldKey}
                  path={itemPath}
                  label={name}
                  onChange={(next) => replaceAt(index, next)}
                />
              </div>
              {controls}
            </li>
          ) : (
            <li key={index} className="rounded-lg border border-line/80">
              <details open={openIndex === index}>
                <summary
                  className="cursor-pointer px-4 py-3 text-sm font-medium text-ink"
                  onClick={(event) => {
                    event.preventDefault();
                    setOpenIndex(openIndex === index ? null : index);
                  }}
                >
                  {describeItem(item, index)}
                </summary>
                <div className="space-y-4 border-t border-line/70 px-4 py-4">
                  <NodeEditor
                    node={item}
                    template={itemTemplate ?? item}
                    fieldKey={fieldKey}
                    path={itemPath}
                    label={name}
                    onChange={(next) => replaceAt(index, next)}
                  />
                  {controls}
                </div>
              </details>
            </li>
          );
        })}
      </ol>
      {itemTemplate !== undefined ? (
        <button
          type="button"
          className={`${adminSmallButtonClass} mt-2.5`}
          onClick={() => {
            setOpenIndex(node.length);
            onChange([...node, blankContent(itemTemplate)]);
          }}
          aria-label={`${label} listesine ekle`}
        >
          Öğe ekle
        </button>
      ) : null}
    </fieldset>
  );
}

function NodeEditor(props: Readonly<NodeEditorProps>) {
  const { node, template, path, onChange } = props;

  if (typeof node === "string") {
    return <TextEditor {...props} node={node} />;
  }
  if (Array.isArray(node)) {
    return <ListEditor {...props} node={node} />;
  }

  const templateRecord = typeof template === "object" && !Array.isArray(template) ? template : node;

  return (
    <div className="space-y-5">
      {Object.entries(node).map(([key, child]) => {
        const childPath = `${path}.${key}`;
        const childLabel = fieldLabel(key);
        const editor = (
          <NodeEditor
            node={child}
            template={templateRecord[key] ?? child}
            fieldKey={key}
            path={childPath}
            label={childLabel}
            onChange={(next) => onChange({ ...node, [key]: next })}
          />
        );

        return typeof child === "string" ? (
          <div key={key}>
            <label htmlFor={childPath} className="mb-1.5 block text-sm font-medium text-ink">
              {childLabel}
            </label>
            {editor}
          </div>
        ) : (
          <div key={key}>{editor}</div>
        );
      })}
    </div>
  );
}

export function PageContentEditor({ initialContent, template, action }: Readonly<PageContentEditorProps>) {
  const [state, formAction, isPending] = useActionState(action, { status: "idle" });
  const [content, setContent] = useState<ContentNode>(initialContent);
  const [savedJson, setSavedJson] = useState(() => JSON.stringify(initialContent));
  const [submittedJson, setSubmittedJson] = useState(savedJson);
  const json = JSON.stringify(content);
  const isDirty = json !== savedJson;

  useEffect(() => {
    if (state.status === "success") {
      setSavedJson(submittedJson);
    }
  }, [state, submittedJson]);

  useEffect(() => {
    if (!isDirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [isDirty]);

  if (typeof content === "string" || Array.isArray(content)) {
    return null;
  }

  const templateRecord = typeof template === "object" && !Array.isArray(template) ? template : content;

  return (
    <form action={formAction} onSubmit={() => setSubmittedJson(json)} className="space-y-4">
      <input type="hidden" name="content" value={json} />
      {Object.entries(content).map(([key, section]) => (
        <details key={key} className={adminPanelClass}>
          <summary className="cursor-pointer px-5 py-4 text-sm font-semibold text-ink">{fieldLabel(key)}</summary>
          <div className="border-t border-line/70 px-5 py-5">
            <NodeEditor
              node={section}
              template={templateRecord[key] ?? section}
              fieldKey={key}
              path={key}
              label={fieldLabel(key)}
              onChange={(next) => setContent({ ...content, [key]: next })}
            />
          </div>
        </details>
      ))}
      <div className="sticky bottom-0 -mx-4 space-y-3 border-t border-line/80 bg-mist/95 px-4 py-3 pr-20 sm:mx-0 sm:rounded-xl sm:border">
        {state.status !== "idle" && !isPending && (state.status === "error" || !isDirty) ? (
          <FlashBanner tone={state.status}>{state.message}</FlashBanner>
        ) : null}
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" disabled={isPending || !isDirty} className={`${adminPrimaryButtonClass} disabled:opacity-50`}>
            {isPending ? "Kaydediliyor..." : "Kaydet ve yayınla"}
          </button>
          <p className="text-sm text-ink/60">{isDirty ? "Kaydedilmemiş değişiklikler var." : "Kaydedilmemiş değişiklik yok."}</p>
        </div>
      </div>
    </form>
  );
}
