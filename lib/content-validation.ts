interface ContentFields {
  title?: string;
  summary?: string;
  content?: string;
}

export function validateContentFields(input: ContentFields): string | null {
  if (input.title !== undefined && input.title.trim().length < 2) {
    return "Başlık en az 2 karakter olmalı.";
  }
  if (input.summary !== undefined && input.summary.trim().length < 5) {
    return "Özet en az 5 karakter olmalı.";
  }
  if (input.content !== undefined && input.content.trim().length < 1) {
    return "Metin boş olamaz.";
  }
  return null;
}
